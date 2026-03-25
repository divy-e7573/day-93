const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
    title: String,
    description: String,
})

const noteModel = mongoose.model('Note', noteSchema);

module.exports = noteModel;

//notes ka data Note nam ke collection mai store hoga 