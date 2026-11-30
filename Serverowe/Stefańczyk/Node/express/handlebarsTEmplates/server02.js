const Datastore = require('@seald-io/nedb')

const coll2 = new Datastore({
    filename: './databases/users.db',
    autoload: true
});
const doc = {
    login: "aaa",
    password: "aaa",
    timestamp: new Date().getTime()
};
coll2.insert(doc, function (err, newDoc) { });
// rosnąco
coll2.find({}).sort({ timestamp: 1 }).exec(function (err, docs) {
    console.log("posortowane dane z kolekcji: ", docs)
});
// malejąco
// coll2.find({}).sort({ timestamp: -1 }).exec(function (err, docs) {
//     console.log("posortowane dane z kolekcji: ", docs)
// });