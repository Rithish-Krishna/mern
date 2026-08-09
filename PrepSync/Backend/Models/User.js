const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        trim: true,
        required: true
    },
    email: {
        type:String,
        required:true,
        unique:true,
        lowercase:true
    },
    password: {
        type:String,
        required:true
    },

    bio: {
        type:String,
        maxlength:400,
        trim:true
    },
    avatar: {
        type: String,
        default: null
    },
    skills: [{
        type: String,
        trim: true
    }],
    
     socialLinks: {
        github: {
            type: String,
            trim: true
        },
        linkedin: {
            type: String,
            trim: true
        },
        portfolio: {
            type: String,
            trim: true
        }
    },

    college: {
        type: String,
        trim: true
    },

    department: {
        type: String,
        trim: true
    },

    year: {
        type: Number,
        min: 1,
        max: 5
    },

    // App data
    streak: {
        type: Number,
        default: 0
    }
})

const user = mongoose.model("user", userSchema);
module.exports = user;