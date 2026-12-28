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
        res.render("list.hbs", {
            cars: docs,
            navigation: context.navigation
        });
    });
});
// })
app.get("/Delete", function (req, res) {
    coll1.find({}, function (err, docs) {
        res.render("delete.hbs", {
            cars: docs,
            navigation: context.navigation
        });
    });
    // res.render('delete.hbs', context);
})
app.get("/Edit", function (req, res) {
    res.render('edit.hbs', context);
})
app.post("/Add", function (req, res) {
    // console.log(req.body)
    let modelNumber = Math.round(Math.random() * 2)
    console.log(modelNumber)
    let modele = ["Fiat", "Astra", "SKoda"]
    const doc = {
        model: modele[modelNumber],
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
app.post("/Delete", function (req, res) {
    let usun = req.body.id
    console.log(usun)
    coll1.remove({ _id: usun }, {}, function (err, numRemoved) {
        console.log("usunięto dokumentów: ", numRemoved)
    });
    coll1.find({}, function (err, docs) {
        res.render("delete.hbs", {
            cars: docs,
            navigation: context.navigation
        });
    });


})
app.post("/DeleteMulti", function (req, res) {
    let usun = req.body.ok
    console.log(usun)
    if (usun[0].length > 1) {

        for (let i = 0; i < usun.length; i++) {
            console.log(usun[i])

            coll1.remove({ _id: usun[i] }, {}, function (err, numRemoved) {
            });
        }
    }
    else {
        coll1.remove({ _id: usun }, {}, function (err, numRemoved) {
            console.log("usunięto dokumentów: ", numRemoved)
        });
    }
    coll1.find({}, function (err, docs) {
        res.render("delete.hbs", {
            cars: docs,
            navigation: context.navigation
        });
    });


})
app.post("/DeleteAll", function (req, res) {
    coll1.remove({}, { multi: true }, function (err, numRemoved) {
        console.log("usunięto wszystkie dokumenty: ", numRemoved)
    });
    res.send("usunięto wszystko")

})








app.use(express.static('static'))

app.listen(PORT, function () {
    console.log("start serwera na porcie " + PORT)
})