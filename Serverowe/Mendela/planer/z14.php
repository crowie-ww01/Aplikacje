<?php
date_default_timezone_set('Europe/Warsaw');
$data = new DateTime('2020-01-01');
$data->setTimestamp(1791400542);
echo $data->format("Y-m-d H:i:s");
