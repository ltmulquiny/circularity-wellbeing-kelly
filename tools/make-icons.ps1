Add-Type -AssemblyName System.Drawing

function New-Icon {
    param(
        [int]$Size,
        [string]$OutPath,
        [bool]$Maskable
    )

    $bmp = New-Object System.Drawing.Bitmap($Size, $Size)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.Clear([System.Drawing.Color]::Transparent)

    $bg = [System.Drawing.Color]::FromArgb(255, 0xFA, 0xF8, 0xF5)
    $teal = [System.Drawing.Color]::FromArgb(255, 0x2F, 0x8F, 0x83)
    $purple = [System.Drawing.Color]::FromArgb(255, 0x6F, 0x5F, 0xA3)

    if ($Maskable) {
        $g.FillRectangle((New-Object System.Drawing.SolidBrush($bg)), 0, 0, $Size, $Size)
        $margin = $Size * 0.24
    } else {
        $radius = $Size * 0.22
        $rect = New-Object System.Drawing.RectangleF(0, 0, $Size, $Size)
        $path = New-Object System.Drawing.Drawing2D.GraphicsPath
        $d = $radius * 2
        $path.AddArc(0, 0, $d, $d, 180, 90)
        $path.AddArc($Size - $d, 0, $d, $d, 270, 90)
        $path.AddArc($Size - $d, $Size - $d, $d, $d, 0, 90)
        $path.AddArc(0, $Size - $d, $d, $d, 90, 90)
        $path.CloseFigure()
        $g.FillPath((New-Object System.Drawing.SolidBrush($bg)), $path)
        $margin = $Size * 0.18
    }

    $ringRect = New-Object System.Drawing.RectangleF($margin, $margin, ($Size - 2 * $margin), ($Size - 2 * $margin))
    $penWidth = $Size * 0.09
    $gapDeg = 8
    $segDeg = 90 - $gapDeg

    $colors = @($purple, $teal, $teal, $purple)
    for ($i = 0; $i -lt 4; $i++) {
        $pen = New-Object System.Drawing.Pen($colors[$i], $penWidth)
        $pen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
        $pen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
        $startAngle = -90 + ($i * 90) + ($gapDeg / 2)
        $g.DrawArc($pen, $ringRect, $startAngle, $segDeg)
    }

    $dotRadius = $Size * 0.035
    $cx = $Size / 2
    $cy = $Size / 2
    $g.FillEllipse((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 0x21, 0x1F, 0x1C))), $cx - $dotRadius, $cy - $dotRadius, $dotRadius * 2, $dotRadius * 2)

    $bmp.Save($OutPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose()
    $bmp.Dispose()
}

$iconsDir = Join-Path $PSScriptRoot "..\icons"
New-Icon -Size 192 -OutPath (Join-Path $iconsDir "icon-192.png") -Maskable $false
New-Icon -Size 512 -OutPath (Join-Path $iconsDir "icon-512.png") -Maskable $false
New-Icon -Size 512 -OutPath (Join-Path $iconsDir "icon-maskable-512.png") -Maskable $true

Write-Output "Icons written to $iconsDir"
