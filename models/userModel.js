const mongoose = require('mongoose');

const addressSchema = new mongoose.Schema({
    city: String,
    street: String
})

const userSchema = new mongoose.Schema({
    name: String,
    age: {
        type: Number,
        min: 10,
        max:50,
    },
    email: {
        type: String,
        required: true,
        lowercase: true
    } ,

    updatedAt: Date,
    hobbies:[String],
    address: addressSchema
});

const userModel = mongoose.model('user', userSchema);

module.exports = userModel;
