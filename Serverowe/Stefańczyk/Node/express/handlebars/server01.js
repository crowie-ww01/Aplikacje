const express = require("express")
const app = express()
const PORT = 3000
const { create } = require('express-handlebars');

const path = require("path")
app.use(express.urlencoded({
    extended: true
}));



app.get("/index", function (req, res) {
    res.render('index.hbs');
})
app.get("/login", function (req, res) {
    res.render('login.hbs');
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
