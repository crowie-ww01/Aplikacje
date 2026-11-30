const express = require("express")
const app = express()
const PORT = 3000;
const path = require("path")





app.use(express.static('static'))

app.get("/", function (req, res) {
    res.sendFile(path.join(__dirname, "/klient.html"))

})

app.get("/fetch", function (req, res) {
    const fs = require("fs")
    const foldernames = fs.readdirSync(__dirname + "/static/cwiczenia");
    // console.log(foldernames.length)
    let filenames = [];
    for (let i = 1; i <= foldernames.length; i++) {
        let lekcja = `lekcja-${i}`
        filenames.push(fs.readdirSync(__dirname + `/static/cwiczenia/lekcja-${i}`))

    }
    let wynik = {
        folders: fs.readdirSync(__dirname + "/static/cwiczenia"),
        lessons: filenames,
    }
    res.send(wynik)
})


app.listen(PORT, function () {
    console.log("start serwera na porcie " + PORT)
})