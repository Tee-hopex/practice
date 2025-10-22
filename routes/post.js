const express = require ('express')
const route = express.Router()
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Import the necessary models
const User = require('../models/user.js');
const Post = require('../models/post.js');

// modules from utils
// const {sendPasswordReset, sendOTP} = require('../util/nodemailer')
// const cloudinary = require('../utils/cloudinary');
// const uploader = require("../utils/multer");

// endpoint to get all users
route.get('/all_post', async (req, res) => {
    try {
        const posts = await Post.find(); 
        return res.status(200).send(posts);
    } catch (error) {
        console.error('Error fetching users:', error);
        return res.status(500).send({message: 'Server error'});
    }
})

// endpoint to create new post
route.post('/create_post', async (req, res) => {
    const {title, content, token} = req.body;

    if (!title || !content || !token) {
        return res.status(400).send({message: 'Title, content, and token are required'});
    }

    try {
        // get user info from token
        const decode = jwt.verify(token, process.env.JWT_SECRET);

        if (!decode) {
            return res.status(401).send({message: 'Invalid token'});
        }

        const user = await User.findById(decode.id);

        if (!user) {
            return res.status(404).send({message: 'User not found'});
        }

        console.log('Decoded token:', decode);

        // create a new post document 
        const newPost = new Post();
        newPost.title = title;
        newPost.content = content;
        newPost.authorId = decode.id; // assuming the token contains id

        await newPost.save();

        //update the user's posts array
        user.posts.push(newPost._id.toString())

        //save the user document
        await user.save();

        return res.status(201).send({message: 'Post created successfully', newPost});



    } catch (error) {
        console.error('Error creating post:', error);
        return res.status(500).send({message: 'Server error'});
    }


});



module.exports = route