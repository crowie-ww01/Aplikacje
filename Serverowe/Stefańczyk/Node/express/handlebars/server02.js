const express = require("express")
const app = express()
const PORT = 3000
const { create } = require('express-handlebars');

const path = require("path")
const context = {
    subject: "02: podstawowy context",
    content: "to jest lorem ipsum",
    footer: "to jest stopka na mojej stronie"
}

app.use(express.urlencoded({
    extended: true
}));



app.get("/index02", function (req, res) {
    res.render('index02.hbs', context);
})







app.use(express.static('static'))
const hbs = create({
    defaultLayout: 'main.hbs', // Domyślny layout: views/layouts/main.hbs
    extname: '.hbs' // rozszerzenie plików szablonów
});

app.engine('.hbs', hbs.engine); // określenie silnika szablonów
app.set('view engine', '.hbs');
app.set('views', path.join(__dirname, 'views')); // ustalamy katalog views

app.listen(PORT, function () {
    console.log("start serwera na porcie " + PORT)
})
