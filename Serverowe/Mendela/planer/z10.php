<?php
date_default_timezone_set('Europe/Warsaw');
$data = new DateTime('2026-10-07 21:15:42');
$data->setDate(2026, 11, 20);
echo $data->format('Y-m-d H:i:s');
