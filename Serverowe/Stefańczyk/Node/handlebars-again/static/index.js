const express = require("express")
const app = express()
const PORT = 3000
const path = require("path")


console.log(path.join(_dirname, "/static/", "z", "v"))
app.get("/nnn", function (req, res) {
    console.log("hello jest /nnn");
    res.send("<b>poszlo coś boldem</b>")
}
)



app.listen(PORT, function () {
    console.log("start serwera na porcie " + PORT)
})
app.use(express.static('static'))