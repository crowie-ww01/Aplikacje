<?php
$polish = new IntlDateFormatter(
    'pl_PL',
    IntlDateFormatter::LONG,
    IntlDateFormatter::SHORT,
    'Europe/Warsaw'
);
$english = new IntlDateFormatter(
    'en_US',
    IntlDateFormatter::LONG,
    IntlDateFormatter::SHORT,
    'Europe/Warsaw'
);
$german = new IntlDateFormatter(
    'de_DE',
    IntlDateFormatter::LONG,
    IntlDateFormatter::SHORT,
    'Europe/Warsaw'
);
echo $polish->format(1791400542);
echo "<br>";
echo $english->format(1791400542);
echo "<br>";
echo $german->format(1791400542);
