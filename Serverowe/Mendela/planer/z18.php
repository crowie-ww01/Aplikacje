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
$polish->setPattern('EEEE, d MMMM yyyy');
$english->setPattern('EEEE, d MMMM yyyy');

echo $polish->format(1791400542);
echo "<br>";
echo $english->format(1791400542);
