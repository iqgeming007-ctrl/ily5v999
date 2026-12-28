using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Threading.Tasks;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

namespace MiftahDesktop;

/// <summary>
/// Main window: hosts the Miftah web app inside WebView2.
/// The site (index.html + assets) is embedded in the executable, extracted to
/// %LOCALAPPDATA%\Miftah\www and served to the WebView from the virtual host
/// https://miftah.local (so localStorage, clipboard and fonts behave like a real site).
/// </summary>
internal sealed class MainForm : Form
{
    private const string Host = "miftah.local";
    private const string WindowTitle = "ILY@5v999 — مختبر الروبوتيك · SG90 و L298N";
    private static readonly Color Paper = Color.FromArgb(245, 241, 232);
    private static readonly Color Ink = Color.FromArgb(16, 42, 43);

    private readonly string _dataDir = Path.Combine(
        Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Miftah");
    private readonly WebView2 _web = new();
    private readonly Label _splash = new();
    private bool _started;
    private bool _fallbackShown;
    private bool _fullscreen;
    private Rectangle _prevBounds;
    private FormWindowState _prevState = FormWindowState.Normal;

    private string WwwDir => Path.Combine(_dataDir, "www");
    private string ProfileDir => Path.Combine(_dataDir, "WebView2");

    /// <summary>F11 toggles fullscreen; Esc leaves it.</summary>
    protected override bool ProcessCmdKey(ref Message msg, Keys keyData)
    {
        if (keyData == Keys.F11)
        {
            ToggleFullscreen();
            return true;
        }
        if (keyData == Keys.Escape && _fullscreen)
        {
            ToggleFullscreen();
            return true;
        }
        return base.ProcessCmdKey(ref msg, keyData);
    }

    // Optional diagnostics: set ILY_DESKTOP_LOG=1 (log in %LOCALAPPDATA%\Miftah\desktop.log) or a file path.
    private static readonly string? LogFile = ResolveLogFile();
    private static string? ResolveLogFile()
    {
        var v = Environment.GetEnvironmentVariable("ILY_DESKTOP_LOG");
        if (string.IsNullOrWhiteSpace(v)) return null;
        if (v == "1") return Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Miftah", "desktop.log");
        return v;
    }
    private static void Log(string message)
    {
        if (LogFile == null) return;
        try { Directory.CreateDirectory(Path.GetDirectoryName(LogFile)!); File.AppendAllText(LogFile, DateTime.Now.ToString("HH:mm:ss.fff") + " " + message + "\r\n"); } catch { /* ignore */ }
    }
    internal static void InstallCrashLogging()
    {
        if (LogFile == null) return;
        Application.ThreadException += (_, e) => Log("ThreadException: " + e.Exception);
        AppDomain.CurrentDomain.UnhandledException += (_, e) => Log("UnhandledException: " + e.ExceptionObject);
    }

    protected override void WndProc(ref Message m)
    {
        if (m.Msg == 0x0010 || m.Msg == 0x0012 || m.Msg == 0x0016 || m.Msg == 0x0002)
            Log("WndProc msg=0x" + m.Msg.ToString("X4") + " wParam=" + m.WParam + " | " + Environment.StackTrace.Replace("\r\n", " <- ").Replace("\n", " <- "));
        try { base.WndProc(ref m); }
        catch (Exception ex) { Log("WndProc exception: " + ex); throw; }
    }

    private void ToggleFullscreen()
    {
        if (!_fullscreen)
        {
            _prevState = WindowState;
            _prevBounds = WindowState == FormWindowState.Normal ? Bounds : RestoreBounds;
            FormBorderStyle = FormBorderStyle.None;
            WindowState = FormWindowState.Normal;
            Bounds = Screen.FromControl(this).Bounds;
        }
        else
        {
            FormBorderStyle = FormBorderStyle.Sizable;
            Bounds = _prevBounds;
            WindowState = _prevState;
        }
        _fullscreen = !_fullscreen;
    }

    public MainForm()
    {
        Log("MainForm ctor");
        Text = WindowTitle;
        Width = 1400;
        Height = 940;
        MinimumSize = new Size(960, 640);
        StartPosition = FormStartPosition.CenterScreen;
        BackColor = Paper;
        AutoScaleMode = AutoScaleMode.Dpi;
        try { Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath); } catch { /* keep default icon */ }

        _splash.Dock = DockStyle.Fill;
        _splash.TextAlign = ContentAlignment.MiddleCenter;
        _splash.Font = new Font("Segoe UI", 15f, FontStyle.Bold);
        _splash.ForeColor = Ink;
        _splash.BackColor = Paper;
        _splash.Text = "ILY@5v999\r\nمختبر الروبوتيك\r\n\r\n… جارٍ التحميل";
        Controls.Add(_splash);

        _web.Dock = DockStyle.Fill;
        _web.DefaultBackgroundColor = Paper;
        _web.Visible = false;
        Controls.Add(_web);

        Shown += async (_, _) => await StartAsync();
        FormClosing += (_, e) => Log("FormClosing reason=" + e.CloseReason + " | " + Environment.StackTrace.Replace("\r\n", " <- ").Replace("\n", " <- "));
        FormClosed += (_, _) => { Log("FormClosed"); try { _web.Dispose(); } catch { /* ignore */ } };
    }

    private async Task StartAsync()
    {
        if (_started) return;
        _started = true;
        try
        {
            Log("StartAsync begin");
            ExtractSite();
            Directory.CreateDirectory(ProfileDir);
            Log("creating WebView2 env");
            var env = await CoreWebView2Environment.CreateAsync(null, ProfileDir);
            Log("env created, ensuring core");
            await _web.EnsureCoreWebView2Async(env);
            Log("core ready");

            var core = _web.CoreWebView2;
            core.Settings.AreDevToolsEnabled = Environment.GetEnvironmentVariable("MIFTAH_DEV") == "1";
            core.Settings.IsStatusBarEnabled = false;
            core.Settings.IsZoomControlEnabled = true;
            core.Settings.IsSwipeNavigationEnabled = false;
            core.Settings.IsPasswordAutosaveEnabled = false;
            core.Settings.IsGeneralAutofillEnabled = false;
            core.SetVirtualHostNameToFolderMapping(Host, WwwDir, CoreWebView2HostResourceAccessKind.Allow);

            core.NavigationStarting += OnNavigationStarting;
            core.NewWindowRequested += OnNewWindowRequested;
            core.NavigationCompleted += OnNavigationCompleted;
            core.ProcessFailed += OnProcessFailed;

            Log("navigating " + $"https://{Host}/index.html");
            core.Navigate($"https://{Host}/index.html");
        }
        catch (WebView2RuntimeNotFoundException ex)
        {
            Log("WebView2 runtime missing: " + ex.Message);
            OfferBrowserFallback("لم يتم العثور على WebView2 Runtime على هذا الجهاز.\r\n" +
                "ثبّت «Microsoft Edge WebView2 Runtime» ثم أعد فتح التطبيق.");
        }
        catch (Exception ex)
        {
            Log("StartAsync exception: " + ex);
            OfferBrowserFallback("تعذّر تشغيل نافذة التطبيق:\r\n" + ex.Message);
        }
    }

    /// <summary>Writes the embedded web app to %LOCALAPPDATA%\Miftah\www (fresh copy on every launch).</summary>
    private void ExtractSite()
    {
        var asm = typeof(MainForm).Assembly;
        var www = Path.GetFullPath(WwwDir);
        var root = www.TrimEnd(Path.DirectorySeparatorChar) + Path.DirectorySeparatorChar;

        try { if (Directory.Exists(www)) Directory.Delete(www, true); } catch { /* locked files: overwrite below */ }
        Directory.CreateDirectory(www);

        var count = 0;
        foreach (var rawName in asm.GetManifestResourceNames())
        {
            var name = rawName.Replace('\\', '/');
            if (!name.StartsWith("www/", StringComparison.Ordinal)) continue;
            var rel = name.Substring(4);
            if (rel.Length == 0 || rel.EndsWith("/", StringComparison.Ordinal)) continue;

            var dest = Path.GetFullPath(Path.Combine(www, rel.Replace('/', Path.DirectorySeparatorChar)));
            if (!dest.StartsWith(root, StringComparison.OrdinalIgnoreCase)) continue;

            Directory.CreateDirectory(Path.GetDirectoryName(dest)!);
            using var src = asm.GetManifestResourceStream(rawName)!;
            using var dst = File.Create(dest);
            src.CopyTo(dst);
            count++;
        }

        if (count == 0 || !File.Exists(Path.Combine(www, "index.html")))
            throw new InvalidOperationException("Embedded app files were not found in the executable.");
    }

    private void OnNavigationStarting(object? sender, CoreWebView2NavigationStartingEventArgs e)
    {
        // Only the packaged app may load inside the window; everything else opens in the default browser.
        if (e.Uri.StartsWith($"https://{Host}/", StringComparison.OrdinalIgnoreCase)) { Log("NavStarting " + e.Uri); return; }
        Log("NavStarting blocked " + e.Uri);
        e.Cancel = true;
        OpenExternal(e.Uri);
    }

    private void OnNewWindowRequested(object? sender, CoreWebView2NewWindowRequestedEventArgs e)
    {
        Log("NewWindowRequested " + e.Uri);
        e.Handled = true;
        OpenExternal(e.Uri);
    }

    private void OnNavigationCompleted(object? sender, CoreWebView2NavigationCompletedEventArgs e)
    {
        Log("NavCompleted success=" + e.IsSuccess + " status=" + e.WebErrorStatus + " http=" + e.HttpStatusCode);
        if (e.IsSuccess)
        {
            _web.Visible = true;
            _web.BringToFront();
            _splash.Visible = false;
            return;
        }
        if (_fallbackShown) return;
        _fallbackShown = true;
        OfferBrowserFallback("تعذّر تحميل واجهة التطبيق (" + e.WebErrorStatus + ").");
    }

    private void OnProcessFailed(object? sender, CoreWebView2ProcessFailedEventArgs e)
    {
        Log("ProcessFailed kind=" + e.ProcessFailedKind + " reason=" + e.Reason + " exitCode=" + e.ExitCode);
        if (IsDisposed) return;
        BeginInvoke(new Action(() =>
        {
            try { if (_web.CoreWebView2 != null) _web.Reload(); } catch (Exception ex) { Log("Reload exception: " + ex.Message); }
        }));
    }

    private void OpenExternal(string? uri)
    {
        if (string.IsNullOrWhiteSpace(uri)) return;
        if (!Uri.TryCreate(uri, UriKind.Absolute, out var parsed)) return;
        if (parsed.Scheme != Uri.UriSchemeHttp && parsed.Scheme != Uri.UriSchemeHttps && parsed.Scheme != "mailto") return;
        try { Process.Start(new ProcessStartInfo(parsed.AbsoluteUri) { UseShellExecute = true }); } catch { /* ignore */ }
    }

    private void OfferBrowserFallback(string message)
    {
        Log("OfferBrowserFallback: " + message.Replace("\r\n", " / "));
        if (_fallbackShown && _web.Visible) return;
        _fallbackShown = true;
        var index = Path.Combine(WwwDir, "index.html");
        var canOpen = File.Exists(index);
        var prompt = message + (canOpen
            ? "\r\n\r\nهل تريد فتح التطبيق في متصفحك بدل ذلك؟"
            : "\r\n\r\nأعد تثبيت التطبيق أو ثبّت WebView2 Runtime.");
        var answer = MessageBox.Show(this, prompt, "ILY@5v999", canOpen ? MessageBoxButtons.YesNo : MessageBoxButtons.OK,
            canOpen ? MessageBoxIcon.Question : MessageBoxIcon.Error);
        if (canOpen && answer == DialogResult.Yes)
        {
            try
            {
                Process.Start(new ProcessStartInfo(new Uri(index).AbsoluteUri) { UseShellExecute = true });
            }
            catch { /* ignore */ }
            Close();
        }
    }
}
