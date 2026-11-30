<?php
$timestamp = 1791400542;
date_default_timezone_set('Europe/Warsaw');
echo "dzień: " . date("l", $timestamp) . "<br>";
echo "numer: " . date("w", $timestamp) . "<br>";
echo "dzien_roku: " . date("z", $timestamp) . "<br>";
echo "dni_w_miesiacu: " . date("t", $timestamp) . "<br>";
echo "przestepny: " . date("L", $timestamp) . "<br>";
