<?php
date_default_timezone_set('Europe/Warsaw');
// echo DateTime::createFromFormat('!m/d/Y', '10/07/2026')->format('Y-m-d');
$data = DateTime::createFromFormat('!m/d/Y', '10/07/2026');
$data2 = DateTime::createFromFormat('!d/m/Y', '10/07/2026');
echo $data->format("Y-m-d");
echo "<br>";
echo $data2->format("Y-m-d");
echo "<br>";

$data3 = DateTime::createFromFormat('Y-m-d', '07.10.2026');
var_dump($data3);
