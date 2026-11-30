<?php
$timestamp = 1791400542;
date_default_timezone_set('Europe/Warsaw');
echo "Dziś mamy: " . date("j F Y ", $timestamp) . "<br>";
echo "dzień: " . date("l", $timestamp) . "<br>";
echo "godzina: " . date("G", $timestamp) . "<br>";
echo "minuta: " . date("i", $timestamp) . "<br>";
echo "sekunda: " . date("s", $timestamp) . "<br>";
echo "czas: " . date("H:i:s", $timestamp) . "<br>";
