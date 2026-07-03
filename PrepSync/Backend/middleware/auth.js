const jwt = require("jsonwebtoken");
const User = require("../Models/user");

const protected = async(req,res,next) =>{
    try{
    let token;
    if(req.headers.authorization && 
        req.headers.authorization.startsWith("Bearer")
    ){
        token = req.headers.authorization.split(" ")[1];
    }
    if(!token){
        return res.status(401).json({
            message:"NO Token"
        });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    //decoded-> {
    //    id: "687....",
    //    iat: 1720....,
    //    exp: 1720....
    //}

    const user = await User.findById(decoded.id).select("-password") //selects everything from the user database expect the password
    if(!user){
        return res.status(401).json({
            message:"USER NOT FOUND"
        });
    }

    req.user = user; //This attaches the user details in the database to the request so the request can access it 
    next();
}
catch(error){
    return res.status(400).json({
        message: "Not authorized, token failed"
    })
}


}

module.exports = protected;