<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <style>
        .hov:hover {
            background-color: yellow;

        }
    </style>
</head>

<body>



    <?php
    $nazwy_dni_tyg = [];

    $fmt = new IntlDateFormatter(
        'pl_PL',
        // 'en_EN',
        IntlDateFormatter::FULL,
        IntlDateFormatter::NONE,
        'Europe/Warsaw'
    );
    for ($i = 1; $i <= 7; $i++) {
        $data = new DateTime();
        $data->setDate(2026, 6, $i);
        $fmt->setPattern('cccc');
        // echo '<br>';
        array_push($nazwy_dni_tyg, $fmt->format($data));
    }
    $nazwy_mies = [];

    for ($i = 1; $i <= 12; $i++) {
        $data = new DateTime();
        $data->setDate(2026, $i, 1);
        $fmt->setPattern('LLLL');
        // echo '<br>';
        array_push($nazwy_mies, $fmt->format($data));
    }
    $choose = '<form method="POST">
<select>';
    foreach ($nazwy_mies as $mies) {
        $choose .= '<option>' . $mies . '</option>';
    }
    $choose .= '</select>
<select>
<option>2026</option>
<option>2027</option>
</select>
<input type="submit" value="ok"';
    $choose .= '</form>';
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
        $txt .= "<td class='hov' style='text-align:center;' ><a href='edit.php?day=$i&m=$mc&y=$rok' 
    style='text-decoration:none; color:black; '>$i</a></td>";
        $licz += 1;
        if ($licz % 7 == 0) {
            $txt .= "<tr>";
        }
    }

    $txt .= "</table>";
    echo $choose;
    echo $txt;
    ?>
</body>

</html>