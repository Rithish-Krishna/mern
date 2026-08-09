const express = require("express");
const cors = require("cors");
require("dotenv").config();
const app = express();
app.use(cors());
app.use(express.json());

//db connection
const connectDb = require("./config/db");
connectDb();

//Routes
const port = process.env.PORT; 
const userroute = require("./Routes/authRoutes");


    
app.get("/",(req,res)=>{
    res.send("HEllO");
});

app.use("/api",userroute);


//Route parameters
// app.get("/user/:userId/books/:bookId", (req,res)=>
// {
//     res.send(`User Id ${req.params.userId} Book Id:${req.params.bookId}`);
// }
// );
// app.post("/user", async (req,res)=>{
//     const data = req.data;

//     const user = new  user(data);
//     await user.save();

//     res.send("Created successully");
// });



app.listen(port,()=>{
    console.log("hello");
});
