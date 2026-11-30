const Datastore = require('@seald-io/nedb')

const coll3 = new Datastore({
    filename: './databases/przedmioty.db',
    autoload: true
});