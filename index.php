<?php
$clicks = 0;
$file = "clicks.txt";
if(file_exists($file)){
    $clicks = file_get_contents($file);
}
?>

<!DOCTYPE html>
<html>
<head>
    <title>Useless Button Generator 🤡</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<h1>Welcome to the Most Useless Website Ever 🚮</h1>
<p id="roast">Click a button... I dare you.</p>

<h3>Total Bad Decisions Made: <span id="total"><?php echo $clicks; ?></span></h3>

<div id="button-container">
    <button onclick="uselessClick()">Don't Click Me</button>
</div>

<audio id="clickSound" src="click.mp3"></audio>

<script src="script.js"></script>
</body>
</html>