<?php
$language = new IntlDateFormatter(
    'pl_PL',
    IntlDateFormatter::FULL,
    IntlDateFormatter::NONE,
    'Europe/Warsaw'
);
echo $language->format(1791400542);
