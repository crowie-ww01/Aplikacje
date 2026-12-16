<!-- <select id="sel">

</select>
<div class="calendar-wrapper">

<?php
    $nazwy_dni_tyg = []; //["Pn", "wt", "Śr", "Czw", "Pt", "Sb", "Nd"];
    $nazwy_dni_mies = [];

    for ($i = 1; $i <= 7; $i++){
        $date = new DateTime();
        $fmt = new IntlDateFormatter(
            'pl_PL',
            IntlDateFormatter::FULL,
            IntlDateFormatter::NONE,
            'Europe/Warsaw'
        );
        $date->setDate(2026,6,$i);
        $fmt->setPattern('cccc');
        array_push($nazwy_dni_tyg, $fmt->format($date));
        
    }

    for ($i = 1; $i <= 12; $i++){
        $date2 = new DateTime();
        $fmt2 = new IntlDateFormatter(
            'pl_PL',
            IntlDateFormatter::FULL,
            IntlDateFormatter::NONE,
            'Europe/Warsaw'
        );
        $date2->setDate()

    }

    $mc = 2;
    $dzien = 1;
    $rok = 2026;
    $fd = date("N", mktime(1,1,1,$mc,$dzien,$rok));
    $max = date("t", mktime(1,1,1,$mc,$dzien,$rok));
    $txt="<table border='1'><tr>";
    foreach ($nazwy_dni_tyg as $a) $txt .= "<th>$a</th>";
    $txt .="</tr><tr>";
    $licznik = 0;
    for ($i = 1; $i < $fd; $i++) {
        $txt .= "<td></td>";
        $licznik++;
    }
    for ($i = 1; $i <= $max; $i++){ 
        $txt .= "<td><a href = '?day=$dzien&m=$mc&y=$rok'>$i<a></td>";
        $licznik++;
        if ($licznik%7==0) $txt .= "<tr>";
        
    }


    $txt .= "</table>";
    echo $txt;
 ?>
 </div> -->