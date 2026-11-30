const fs = require("fs")
const filenames = [fs.readdirSync(__dirname + "/static/cwiczenia/lekcja-1")];
const foldernames = ['lekcja-1'];
let wynik = {
    folders: foldernames,
    lessons: filenames,
}
// console.log(filenames)
console.log(JSON.stringify(wynik, null, 5))

