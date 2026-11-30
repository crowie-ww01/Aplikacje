<?php
$nazwy_dni_tyg = [];

for ($i = 1; $i <= 7; $i++) {
    $data = new DateTime();
    $fmt = new IntlDateFormatter(
        'pl_PL',
        IntlDateFormatter::FULL,
        IntlDateFormatter::NONE,
        'Europe/Warsaw'
    );
    $data->setDate(2026, 6, $i);
    $fmt->setPattern('cccc');
    // echo '<br>';
    array_push($nazwy_dni_tyg, $fmt->format($data));
}


// $nazwy_dni_tyg = ["Pn", "wt", "Śr", "Czw", "Pt", "Sb", "Nd"];
$mc = 2;
$dzien = 1;
$rok = 2026;
$fd = date("N", mktime(1, 1, 1, $mc, $dzien, $rok));
$max = date("t", mktime(1, 1, 1, $mc, $dzien, $rok));
// echo $max;
$txt = "<table border='1'><tr>";
foreach ($nazwy_dni_tyg as $a) $txt .= "<th>$a</th>";
$txt .= "</tr>";
$licz = 0;
for ($i = 1; $i < $fd; $i++) {
    $txt .= "<td></td>";
    $licz += 1;
}
for ($i = 1; $i <= $max; $i++) {
    $txt .= "<td style='text-align:center;'><a href='edit.php?day=$dzien&m=$mc&y=$rok' style='text-decoration:none; color:black;'>$i</a></td>";
    $licz += 1;
    if ($licz % 7 == 0) {
        $txt .= "<tr>";
    }
}

$txt .= "</table>";
echo $txt;
