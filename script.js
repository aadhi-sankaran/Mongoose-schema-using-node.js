 const mongoose = require('mongoose');
const User = require('./models/userModel');
mongoose.connect('mongodb://127.0.0.1:27017/project')
    .then(() => {
        console.log('Successfully connected to Mongoose.');
        run();
    })
    .catch((err) => {
        console.error('Mongoose connection error:', err);
    });

async function run() {
    try {
        // Create
        const newUser = new User({
            name: 'Sakthi',
            age: 22,
            email: 'sangeetharasu@cctech.in',
            hobbies: ['Designer','Gamer','Majesian'],
            address: {
                street: '7th, Cross St.',
                city: 'Madurai = 632 258'
            }
        })
        const createdUser = await newUser.save();

        // // Read or Find
        // const foundUser = await User.findOne({ email: 'selva@cctech.com' });
        // if (foundUser) {
        //     console.log(`Found user: ${foundUser.name} (${foundUser.age})`);

        // //Update
        //     const updatedUser = await User.findByIdAndUpdate(
        //         foundUser._id,
        //         {
        //             $set: { name: 'Selva Ganesh Kumar' },
        //             $push: { hobbies: 'Gardening' },
        //             updatedAt: Date.now()
        //         },
        //         { new: true }
        //     );

        //     console.log('Updated name:', updatedUser.name);
        //     console.log('New hobbies:', updatedUser.hobbies);

        // //Delete
        //     const deleteResult = await User.findByIdAndDelete(updatedUser._id);
        //     console.log(`User ${deleteResult.name} was deleted.`);
        //     const isUserGone = await User.findById(updatedUser._id);
        // } else {
        //     console.log('User not found after creation check.');
        // }


    }
        catch (err) {
        console.error('Error saving user or running script:', err.message);

    }
}