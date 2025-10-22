const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    title: {type: String, required: true},
    content: {type: String, required: true},
    authorId: String,
    timestamp: {type: Date, default: Date.now}
    
}, {
    collection: 'posts',
})

const model = mongoose.model('Post', postSchema);
module.exports = model

// module.exports = mongoose.model('Member', userSchema);