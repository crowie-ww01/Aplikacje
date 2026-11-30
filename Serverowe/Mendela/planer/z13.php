<?php
date_default_timezone_set('Europe/Warsaw');
$data = new DateTime('2026-10-07 21:15:42');
echo $data->getTimestamp();
