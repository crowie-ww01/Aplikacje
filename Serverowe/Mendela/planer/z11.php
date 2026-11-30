<?php
date_default_timezone_set('Europe/Warsaw');
$data = new DateTime('2026-10-07 21:15:42');
$data2 = new DateTime('2026-10-07 21:15:42');

$data->setTIme(0, 0);
$data2->setTIme(23, 59, 59);
echo $data->format("Y-m-d H:i:s");
echo "<br>";
echo $data2->format("Y-m-d H:i:s");
