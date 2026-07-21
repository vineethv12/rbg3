<?php
// ── Shared image optimizer ────────────────────────────────────────────────────
// Converts an uploaded image to a resized WebP (max 1920px, quality 80) so the
// website loads fast. Returns the new filename on success, or null if the
// server cannot convert (caller should fall back to saving the original).
if (!function_exists('rga_optimize_image')) {
    function rga_optimize_image(string $tmpPath, string $mimeType, string $destDir, string $prefix): ?string {
        if ($mimeType === 'image/gif') return null; // keep GIFs (may be animated)
        if (!function_exists('imagecreatefromstring') || !function_exists('imagewebp')) return null;

        $data = @file_get_contents($tmpPath);
        if ($data === false) return null;
        $src = @imagecreatefromstring($data);
        if ($src === false) return null;

        $origW = imagesx($src);
        $origH = imagesy($src);
        $maxPx = 1920;
        if ($origW > $maxPx || $origH > $maxPx) {
            $scale = min($maxPx / $origW, $maxPx / $origH);
            $newW  = (int)round($origW * $scale);
            $newH  = (int)round($origH * $scale);
            $dst   = imagecreatetruecolor($newW, $newH);
            imagealphablending($dst, false);
            imagesavealpha($dst, true);
            imagecopyresampled($dst, $src, 0, 0, 0, 0, $newW, $newH, $origW, $origH);
            imagedestroy($src);
            $src = $dst;
        }

        if (!is_dir($destDir)) { @mkdir($destDir, 0755, true); }
        $filename = $prefix . '_' . uniqid() . '.webp';
        $ok = @imagewebp($src, $destDir . $filename, 80);
        imagedestroy($src);
        return $ok ? $filename : null;
    }
}
