const express = require("express")
const app = express()
const PORT = 3000
const { create } = require('express-handlebars');
const path = require("path")

//
app.use(express.urlencoded({
    extended: true
}));

//hhh
const hbs = create({
    defaultLayout: 'main.hbs', // Domyślny layout: views/layouts/main.hbs
    extname: '.hbs' // rozszerzenie plików szablonów
});

app.engine('.hbs', hbs.engine); // określenie silnika szablonów
app.set('view engine', '.hbs');
app.set('views', path.join(__dirname, 'views')); // ustalamy katalog views

//dbb
const Datastore = require('@seald-io/nedb')

const coll1 = new Datastore({
    filename: './databases/kolekcja.db',
    autoload: true
});



const context = {
    navigation: [
        { title: "Cars" },
        { title: "Add" },
        { title: "List" },
        { title: "Delete" },
        { title: "Edit" },
    ],


}


app.get("/", function (req, res) {
    res.render('index.hbs', context);
})
app.get("/Cars", function (req, res) {
    res.render('index.hbs', context);
})
app.get("/Add", function (req, res) {
    res.render('add.hbs', context);
})
app.get("/List", function (req, res) {
    coll1.find({}, function (err, docs) {
        coll1.count({}, function (err, count) {
            let lista = []
            for (let i = 0; i < count; i++) {
                // console.log(docs[i]._id)
                lista.push(docs[i]._id)
            }
            console.log(lista)
            res.render('list.hbs', { id: lista, navigation: context.navigation });
        });
    });


})
app.get("/Delete", function (req, res) {
    res.render('delete.hbs', context);
})
app.get("/Edit", function (req, res) {
    res.render('edit.hbs', context);
})
app.post("/Add", function (req, res) {
    // console.log(req.body)
    let modele = ["Fiat", "Astra", "SKoda"]
    const doc = {
        model: modele[Math.round(Math.random() * 3)],
        ubezpieczenie: req.body.ubezpieczenie,
        benzyna: req.body.benzyna,
        uszkodzony: req.body.uszkodzony,
        naped: req.body.naped,
    }
    let result = ""
    coll1.insert(doc, function (err, newDoc) {
        // console.log("dodano dokument (obiekt): ", newDoc, ", unikalne id dokumentu: ", newDoc._id)
        console.log("new car (Model:", newDoc.model, ") with id =", newDoc._id, "added to database")


        res.render('add.hbs', { id: "new car (Model: " + newDoc.model + ") with id = " + newDoc._id + " added to database", navigation: context.navigation });
    });

})









app.use(express.static('static'))

app.listen(PORT, function () {
    console.log("start serwera na porcie " + PORT)
})