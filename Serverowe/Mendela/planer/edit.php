<?php
print_r($_POST);
if (isset($_POST['z'])) header("Location:planer.php");
$form = '<form action="" method="post">';
$form .= '<textarea></textarea><br>';
$form .= '<button>Anuluj</button>';
$form .= '<button>Skasuj</button>';
$form .= '<button type="submit" name="z">Ok</button>';

$form .= '</form>';
echo $form;
