const express = require("express");
require("dotenv").config();
const app = express();
app.use(express.json());

//db connection
const connectDb = require("./config/db");
connectDb();

//Routes
const port = process.env.PORT; 
const userroute = require("./Routes/Userroute");
const healthRoutes = require("./Routes/healthroute");
const paraRouter = require("./Routes/pararoute");



app.get("/",(req,res)=>{
    res.send("HEllO");
});
app.use("/health",healthRoutes);
app.use("/health",healthRoutes);
//Query parameters
app.use(paraRouter);
app.use("/api",userroute);
app.all("/*splat",(req,res)=>{
    res.send("Error 404 page not found");
});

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
