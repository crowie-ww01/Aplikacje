const express = require("express")
const app = express()
const PORT = 3000
const { create } = require('express-handlebars');

const path = require("path")
const context = {
    subject: "04: dane z tablicy, select",
    fields: [
        { name: "title" },
        { name: "author" },
        { name: "lang" }
    ],
    books: [
        { title: "Lalka", author: "B Prus", lang: "PL" },
        { title: "Hamlet", author: "W Szekspir", lang: "ENG" },
        { title: "Pan Wołodyjowski", author: "H Sienkiewicz", lang: "PL" },
        { title: "Zamek", author: "F Kafka", lang: "CZ" }
    ]
}

app.use(express.urlencoded({
    extended: true
}));



app.get("/index04", function (req, res) {
    res.render('index04.hbs', context);
})
app.get("/handle04", function (req, res) {

    console.log(req.query.wybrane)
    res.send("")

})


console.log("--- cały obiekt context")
console.log(context)
console.log("--- tablica fields z obiektu context")
console.log(context.fields)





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
