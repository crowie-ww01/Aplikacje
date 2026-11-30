<?php
date_default_timezone_set('Europe/Warsaw');
echo date("Y-m-d H:i:s", mktime(0, 0, 0, 1, 1, 2026));
echo "<br>";
echo date("Y-m-d H:i:s", mktime(21, 15, 42, 10, 7, 2026));
echo "<br>";
echo date("Y-m-d H:i:s", mktime(18, 0, 0, 11, 20, 2026));
