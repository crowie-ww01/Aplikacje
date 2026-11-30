<?php
date_default_timezone_set('Europe/Warsaw');
$timestamp = mktime(21, 15, 42, 10, 7, 2026);
echo $timestamp . "<br>";
echo date("Y-m-d H:i:s", $timestamp);
