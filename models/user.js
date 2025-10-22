const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: {type: String, required: true},
    email: {type: String, required: true, unique: true},
    password: {type: String},
    phone: {type: String},
    posts: [String],
    profile_pic_url : {type: String, default: ''},
    profile_pic_id : {type: String, default: ''},
    isOnline: {type: Boolean, default: false},
    timestamp: {type: Date, default: Date.now}
}, {
    collection: 'users',
})

const model = mongoose.model('User', userSchema);
module.exports = model

// module.exports = mongoose.model('Member', userSchema);