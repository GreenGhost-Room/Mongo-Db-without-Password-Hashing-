const express=require("express");
const jwt=require("jsonwebtoken");
const JWT_SECRET="USER_APP";
const mongoose=require("mongoose");
const  { UserModel,TodoModel }=require('./db');
await mongoose.connect("mongodb+srv://sawarnitiwari05_db_user:ZnbgZRhjDlLFtUc1@cluster0.5k6jicx.mongodb.net/todo-app-sawarni");

const app=express();
app.use(express.json());
app.post("/signup",async function(req,res){
    const email=req.body.email;
    const password=req.body.password;
    const name=req.body.name;
    try{
    await UserModel.create({
        email:email,
        password:password,
        name:name
    })
   }catch (error) {
        return res.status(400).json({
            message: "User already exists!",
        });
    }
    res.json({
        message:"you are signup"
    })


})
app.post("/signin",async function(req,res){
    const email=req.body.email;
    const password=req.body.password;
    const user= await UserModel.findOne({
        email:email,
        password:password
    })
    console.log(user);
    if(user){
        const token=jwt.sign({
            id: user._id.toString()
        },JWT_SECRET);
        res.json({
            token:token
        });
    }else{
        res.status(403).json({
            message:"incorrect credentails"
        })
    }
})
app.post("/todo",auth,async function(req,res){
    const title=req.body.title;
    const done=req.body.done;
    const userId=req.userId;
    await TodoModel.create({
        title,
        done,
        userId
    })
    res.json({
        userId:userId,
        message:"todo created"
    })

})
app.get("/todos",auth,async function(req,res){
     const userId=req.userId;
     const todos=await TodoModel.find({
        userId:userId
     })
    res.json({
        todos
    })
})    
function auth(req,res,next){
    const token=req.headers.token;
    const decodedData=jwt.verify(token,JWT_SECRET);
    if(decodedData){
        req.userId=decodedData.id;
        next();
    }else{
        res.status(403).json({
            message:"incorrect Credentails"
        })
    }
}    


app.listen(3000);