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
// console.log(filenames)
console.log(JSON.stringify(wynik, null, 5))

