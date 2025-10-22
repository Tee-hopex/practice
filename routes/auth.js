const express = require ('express')
const route = express.Router()
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Import the Member model
const User = require('../models/user.js');

// modules from utils
// const {sendPasswordReset, sendOTP} = require('../util/nodemailer')
const cloudinary = require('../utils/cloudinary');
const uploader = require("../utils/multer");


// endpoint to create new user
route.post('/register', async (req, res) => {
    const {username, email, password, phone} = req.body;

    try {
        // Check if user already exists
        const existingUser = await User.findOne({email});
        if (existingUser) {
            return res.status(400).send({message: 'User already exists'});
        } 

        //hash password before saving (optional)
        const hashedPassword = await bcrypt.hash(password, 10);
        
        const newUser = new User()
        newUser.username = username
        newUser.email = email
        newUser.password = hashedPassword
        newUser.phone = phone
        await newUser.save()
        return res.status(201).send({message: 'User registered successfully', newUser});
        
    } catch (error) {
        console.error('Error registering user:', error);
        return res.status(500).send({message: 'Server error'});
    }

})


// endpoint to login user
route.post('/login', async (req, res) => {
    const {email, password} = req.body;
    try{
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).send({message: 'User does not exist'});
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if(!isPasswordValid){
            return res.status(400).send({message: 'Invalid credentials'});
        }

        // Generate JWT token
        const token = jwt.sign({
            id: user._id, 
            email: user.email,
            username: user.username
        }, process.env.JWT_SECRET, {expiresIn: '1h'});
        
        return res.status(200).send({message: 'Login successful', token});

    } catch (error) {
        console.error('Error logging in user:', error);
        return res.status(500).send({message: 'Server error'});
    }
})

// endpoint to get all users
route.get('/all', async (req, res) => {
    try {
        const users = await User.find().select('-password'); // Exclude passwords
        return res.status(200).send(users);
    } catch (error) {
        console.error('Error fetching users:', error);
        return res.status(500).send({message: 'Server error'});
    }
})

// endpoint to delete user
route.delete('/delete', async (req, res) => {
    const {userId} = req.body;
    try {
        const deletedUser = await User.findByIdAndDelete(userId);
        if (!deletedUser) {
            return res.status(404).send({message: 'User not found'});
        }
        return res.status(200).send({message: 'User deleted successfully', deletedUser});

    } catch (error) {
        console.error('Error deleting user:', error);
        return res.status(500).send({message: 'Server error'});
    }

})

// endpoint to edit user details and profile picture
route.put('/edit/:id', uploader.single('profile_pic'), async (req, res) => {
    const userId = req.params.id;
    const {username, phone} = req.body;

    try {
        // check if user exists
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).send({message: 'User not found'});
        }

        let profilePicUrl = user.profile_pic_url;
        let profilePicId = user.profile_pic_id;
        // check if new profile picture is uploaded
        if (req.file) {
            // upload new profile picture to cloudinary
            const {secure_url, public_id} = await cloudinary.uploader.upload(req.file.path, {folder: 'profile_pics'});
            profilePicUrl = secure_url;
            profilePicId = public_id;

            // delete old profile picture from cloudinary if exists
            if (user.profile_pic_id) {
                await cloudinary.uploader.destroy(user.profile_pic_id);
            }
        }

        // update user details
        user.username = username || user.username;
        user.phone = phone || user.phone;
        user.profile_pic_url = profilePicUrl;
        user.profile_pic_id = profilePicId;
        await user.save();

        return res.status(200).send({message: 'User updated successfully', user});

        
    } catch (error) {
        console.error('Error updating user:', error);
        return res.status(500).send({message: 'Server error'});
    }

})



module.exports = route