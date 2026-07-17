<?php
// Server-side deploy helper (no SSH). CI uploads deploy.zip + a token file,
// then hits this URL. It replaces .next cleanly, extracts the zip over httpdocs,
// and touches web.config so iisnode recycles. Token-gated.
$root = __DIR__;
$expected = @file_get_contents($root . '/.deploytoken');
$given = isset($_GET['token']) ? $_GET['token'] : '';
if (!$expected || !hash_equals(trim($expected), $given)) {
    http_response_code(403);
    exit('forbidden');
}
$zip = $root . '/deploy.zip';
if (!is_file($zip)) {
    http_response_code(404);
    exit('no deploy.zip');
}
function rrmdir($d) {
    if (!is_dir($d)) return;
    foreach (scandir($d) as $f) {
        if ($f === '.' || $f === '..') continue;
        $p = $d . '/' . $f;
        is_dir($p) ? rrmdir($p) : @unlink($p);
    }
    @rmdir($d);
}
// Clean stale build so removed files (e.g. old segment folders) don't linger.
rrmdir($root . '/.next');
$z = new ZipArchive();
if ($z->open($zip) !== true) {
    http_response_code(500);
    exit('zip open failed');
}
$z->extractTo($root);
$z->close();
@unlink($zip);
@touch($root . '/web.config');
echo 'deployed ok';
