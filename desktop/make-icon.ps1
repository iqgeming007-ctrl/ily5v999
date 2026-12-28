# Generates app.png (256x256) and app.ico from the Miftah brand mark.
Add-Type -AssemblyName System.Drawing
$proj = Split-Path -Parent $MyInvocation.MyCommand.Path
$S = 256 / 44.0

function Get-Scaled([double]$v) { return [single]($v * $S) }

$bmp = New-Object System.Drawing.Bitmap 256, 256
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
$g.Clear([System.Drawing.Color]::Transparent)

# rounded square background (same shape as the site's favicon)
$path = New-Object System.Drawing.Drawing2D.GraphicsPath
$rad = Get-Scaled 13
$w = 256.0
$path.AddArc(0, 0, $rad * 2, $rad * 2, 180, 90)
$path.AddArc($w - $rad * 2, 0, $rad * 2, $rad * 2, 270, 90)
$path.AddArc($w - $rad * 2, $w - $rad * 2, $rad * 2, $rad * 2, 0, 90)
$path.AddArc(0, $w - $rad * 2, $rad * 2, $rad * 2, 90, 90)
$path.CloseFigure()
$orange = New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml('#F46B3C'))
$g.FillPath($orange, $path)

# soft inner highlight along the edge
$penRing = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(36, 255, 255, 255)), (Get-Scaled 1.2)
$g.DrawPath($penRing, $path)

# waveform: M10 23h7l3.2-8 4.8 15 3-7H34
$pts = @(@(10, 23), @(17, 23), @(20.2, 15), @(25, 30), @(28, 23), @(34, 23))
$pen = New-Object System.Drawing.Pen ([System.Drawing.ColorTranslator]::FromHtml('#102A2B')), (Get-Scaled 3.1)
$pen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
$pen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
$pen.LineJoin = [System.Drawing.Drawing2D.LineJoin]::Round
$prevX = Get-Scaled $pts[0][0]
$prevY = Get-Scaled $pts[0][1]
for ($i = 1; $i -lt $pts.Count; $i++) {
  $x = Get-Scaled $pts[$i][0]
  $y = Get-Scaled $pts[$i][1]
  $g.DrawLine($pen, $prevX, $prevY, $x, $y)
  $prevX = $x
  $prevY = $y
}

# cream dot at the end of the pulse
$dotBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml('#FFF7E8'))
$dr = Get-Scaled 2.9
$cx = Get-Scaled 34
$cy = Get-Scaled 23
$g.FillEllipse($dotBrush, $cx - $dr, $cy - $dr, $dr * 2, $dr * 2)
$g.Dispose()

$pngPath = Join-Path $proj 'app.png'
$bmp.Save($pngPath, [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()

# ICO container with a single 256x256 PNG entry
$png = [System.IO.File]::ReadAllBytes($pngPath)
$ico = New-Object System.IO.MemoryStream
$bw = New-Object System.IO.BinaryWriter $ico
$bw.Write([uint16]0); $bw.Write([uint16]1); $bw.Write([uint16]1)
$bw.Write([byte]0); $bw.Write([byte]0); $bw.Write([byte]0); $bw.Write([byte]0)
$bw.Write([uint16]1); $bw.Write([uint16]32); $bw.Write([uint32]$png.Length); $bw.Write([uint32]22)
$bw.Write($png)
$bw.Flush()
[System.IO.File]::WriteAllBytes((Join-Path $proj 'app.ico'), $ico.ToArray())
Write-Output ("icon ok: png=" + $png.Length + " bytes, ico=" + $ico.Length + " bytes")
