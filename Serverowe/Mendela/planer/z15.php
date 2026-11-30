<?php
date_default_timezone_set('Europe/Warsaw');
$od = new DateTime('2026-10-07 21:15:42');
$do = new DateTime('2026-11-20 18:00:00');
$roznica = $od->diff($do);
echo $roznica->format('%a');
echo "<br>";
echo $roznica->format('%h:%i:%s');
