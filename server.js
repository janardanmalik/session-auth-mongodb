const connection=require('./config');
const bcrypt=require('bcrypt');
const express=require('express');
const User=require('./UserModel');
const MongoStore=require('connect-mongo');
const cookieParser=require('cookie-parser');
const session =require('express-session');
require('dotenv').config();
const app=express();

app.use(express.json());
app.use(cookieParser());
app.use(session({
    name:'sid',
    secret:'1234',
    resave:false,
    saveUninitialized:false,
    cookie:{
        httpOnly:true// js cannot access
       // 1day
    },
    store:MongoStore.create({
     mongoUrl:process.env.MONGO_URI
    })
}));
// signing up
app.post('/SignUp',async (req,res)=>{
   const {username,password,email}= req.body;
   const hashedPassword=await bcrypt.hash(password,10);
   const newUser= new User({
    username,
    password:hashedPassword,
    email
   });
   await newUser.save();
   res.status(201).send('User registerd')
});
// logging up 
app.post('/login',async(req,res)=>{
const {username,password,rememberMe}=req.body;
const user=await User.findOne({username});
if(!user){
    console.log('User not found');
}
const isMatched= await bcrypt.compare(password,user.password);
if(!isMatched){
    console.log('Invalid credentials');
}
req.session.userId=user._id;
if(rememberMe){
req.session.cookie.maxAge=24*60*60*1000;
req.session.isRemembered=true; // 30 days
}
else{
req.session.cookie.maxAge=60*1000;
req.session.isRemembered=false;
}

 req.session.save(err => {
    if (err) {
      console.error('Session save error', err);
      return res.status(500).json({ message: 'Internal error' });
    }
    res.json({ message: 'Logged in'});
  });
});

function isAuth(req, res, next) {
    if (req.session.userId) {
        return next();
    }
    return res.status(401).json({ message: "Unauthorized" });
}
// Log out 
app.post('/logout', (req, res) => {
  // destroy session on server and clear cookie
  req.session.destroy(err => {
    res.clearCookie('sid', { path: '/' });
    if (err) return res.status(500).json({ message: 'Logout error' });
    res.json({ message: 'Logged out' });
  });
});
// view profile
app.get('/profile', isAuth, async (req, res) => {
  const user = await User.findById(req.session.userId).select('-password');
  res.json(user);
});


const PORT=process.env.PORT||3000;
// Wait for MongoDB connection before starting server
connection().then(()=>{
    app.listen(PORT,()=>{
        console.log('server is running on port',PORT);
    });
}).catch((err)=>{
    console.error('Failed to start server:',err);
    process.exit(1);
});
module.exports=app;