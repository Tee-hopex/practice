
const express = require('express');
const cors = require('cors')

// dotenv configuration
require('dotenv').config();

// Database connection
const connectDB = require('./db.js')

connectDB(); // Connect to MongoDB




const app = express();  
const PORT = process.env.PORT || 3000;

// cors configuration
app.use(cors({
    origin: function(origin, callback) {
        // allow only requests that come from the exact allowed origin
        if (origin === "https://class-todo-list.netlify.app") {
            return callback(null, true);
        }
        // reject all other origins (and requests without an Origin header)
        return callback(new Error('CORS policy: This origin is not allowed.'));
    },
    optionsSuccessStatus: 200
}))

// Middleware to parse JSON bodies
app.use(express.json());

// middleware to link routes
app.use('/auth', require('./routes/auth'));
app.use('/post', require('./routes/post'));


app.get("/", (req, res) => {
    return(res.send("Welcome to the Practice API"));

})

app.listen(PORT, () => {console.log(`Server is running on port http://localhost:${PORT}`)});