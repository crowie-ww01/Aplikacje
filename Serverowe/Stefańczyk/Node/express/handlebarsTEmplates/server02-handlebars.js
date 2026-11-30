const Datastore = require('@seald-io/nedb')

const express = require("express")
const app = express()
const PORT = 3000
const { create } = require('express-handlebars');

const path = require("path")
app.use(express.urlencoded({
    extended: true
}));

const coll2 = new Datastore({
    filename: './databases/users.db',
    autoload: true
});
coll2.find({}, function (err, docs) {
    // console.log(docs)
    let context = {}
    for (let user in docs) {
        context += user
    }
    console.log(context)

    app.get("/", function (req, res) {
        res.render('index.hbs');
    })
    app.get("/handlebars", function (req, res) {
        // console.log(req.query.login)
        const users = {
            login: req.query.login,
            password: req.query.password,
            timestamp: new Date().getTime()
        }
        coll2.insert(users, function (err, newDoc) {
            // console.log("dodano dokument (obiekt): ", newDoc, ", unikalne id dokumentu: ", newDoc._id)
        });
        res.render('index.hbs');
    })


});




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
