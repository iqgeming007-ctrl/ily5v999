using System;
using System.Windows.Forms;

namespace MiftahDesktop;

internal static class Program
{
    [STAThread]
    private static void Main()
    {
        MainForm.InstallCrashLogging();
        Application.SetHighDpiMode(HighDpiMode.PerMonitorV2);
        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);
        Application.Run(new MainForm());
    }
}
