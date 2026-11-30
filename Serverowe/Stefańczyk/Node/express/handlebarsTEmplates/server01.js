const Datastore = require('@seald-io/nedb')

const coll1 = new Datastore({
    filename: './databases/kolekcja.db',
    autoload: true
});

// const doc = {
//     a: "a",
//     b: "b"
// };
// coll1.insert(doc, function (err, newDoc) {
//     console.log("dodano dokument (obiekt): ", newDoc, ", unikalne id dokumentu: ", newDoc._id)
// });
// -----------------------------------------------------------------------------------------------------
// console.log("PRZED FOR: ", new Date().getMilliseconds())
// for (let i = 0; i < 3; i++) {
//     let doc = {
//         a: "a" + i,
//         b: "b" + i
//     };
//     coll1.insert(doc, function (err, newDoc) {
//         console.log("INSERT: id dokumentu: ", newDoc._id, "DODANO: ", new Date().getMilliseconds())
//     });
// }
// console.log("PO FOR: ", new Date().getMilliseconds())
// -----------------------------------------------------------------------------------------------------
// coll1.findOne({ _id: 'znDCwMFyjHY3xTeR' }, function (err, doc) {
//     console.log("----- obiekt pobrany z bazy: ", doc)
// });
// -----------------------------------------------------------------------------------------------------
// coll1.find({}, function (err, docs) {
//     console.log("----- tablica obiektów pobrana z bazy: ", docs)
// });
// -----------------------------------------------------------------------------------------------------
// coll1.find({ a: "a" }, function (err, docs) {
//     console.log("dokumenty: ", docs)
// });
// -----------------------------------------------------------------------------------------------------
// coll1.count({}, function (err, count) {
//     console.log("dokumentów jest: ", count)
// });
// -----------------------------------------------------------------------------------------------------
// coll1.count({ a: "a" }, function (err, count) {
//     console.log("dokumentów jest: ", count)
// });
// -----------------------------------------------------------------------------------------------------
// coll1.remove({ a: "a" }, {}, function (err, numRemoved) {
//     console.log("usunięto dokumentów: ", numRemoved)
// });
// -----------------------------------------------------------------------------------------------------
// coll1.remove({ a: "a1" }, { multi: true }, function (err, numRemoved) {
//     console.log("usunięto dokumentów: ", numRemoved)
// });
// -----------------------------------------------------------------------------------------------------
// coll1.remove({}, { multi: true }, function (err, numRemoved) {
//     console.log("usunięto wszystkie dokumenty: ", numRemoved)
// });
// -----------------------------------------------------------------------------------------------------
