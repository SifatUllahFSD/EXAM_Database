const mongoose = require('mongoose');
const { type } = require('node:os');
const{ Schema } = mongoose;

const registrationSchema = new Schema({
    username: {type: String},
    email:{type: String},
    password:{type: String}

});
module.exports = mongoose.model('Registration', registrationSchema);
