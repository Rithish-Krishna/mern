const User = require("../Models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const registerUser = async (req,res)=>{
    const {name, email, password} = req.body;
    console.log(name,email,password);
    if(!name||!email||!password){
        return res.status(400).json({
            message:"Please fill All the details"
        })
    }

    const exsistingUser = await User.findOne({
        email
    });

    if(exsistingUser){
        return res.status(409).json({
            message:"Already LoggedIn"
        });
    }

    const hashedpassword = await bcrypt.hash(password,10);

    const user = new  User({
        name,
        email,
        password:hashedpassword
    });

    await user.save();
    const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
);

    return res.status(200).json({
        message:"Successfully Created the User",
        token
    })
}

const login = async(req,res) =>{
    try{
        const {email, password} = req.body;
    if(!email||!password){
        return res.status(400).json({
            message:"Fill the necessary fields"
        }
        )
    }
    const user = await User.findOne({
        email
    });

    if(!user){
        return res.status(409).json({
            message:"Invalid Email"
        });
    }

    const isUser = await bcrypt.compare(password,user.password);

    if(!isUser){
        return res.status(410).json({
            message:"Invalid password"
        });
    }

    const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
    );

    return res.status(200).json({
        token
    });

    }
    catch(error){
        return res.status(500).json({
            message:"server error",
            error:error.message
        });
    }
}

const getMe = async(req,res)=>{
    return res.status(200).json(req.user);
}


module.exports = {
    registerUser,
    login,
    getMe
};