if(process.env.NODE_ENV !== "production"){
    require("dotenv").config();
}

const express=require("express");
const app= express();
const mongoose=require("mongoose");
const path=require("path");
const methodOverride= require("method-override");
const ejsMate= require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js");
const listingRouter= require("./routes/listing.js");
const reviewRouter= require("./routes/review.js");
const userRouter= require("./routes/user.js");
const session= require("express-session");
const MongoStore= require("connect-mongo");
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy= require("passport-local");
const User= require("./models/user.js")
const AtlasDB= process.env.ATLAS_URI;

main().then(()=>{
    console.log("Connection Successful");
}).catch((err)=>{
    console.log(err);
});

async function main(){
    await mongoose.connect(AtlasDB);
};

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));
app.engine("ejs",ejsMate);
app.use(express.static(path.join(__dirname,"/public")));


const store = MongoStore.create({
    mongoUrl: AtlasDB,
    crypto:{
        secret: process.env.SECRET,
    },
    touchAfter: 24 * 3600 // time period in seconds
});
store.on("error",()=>{
    console.log("Error in Mongo session store" , err);
});

const sessionOptions={
    store,
    secret: process.env.SECRET, 
    resave:false, 
    saveUninitialized: true,
    cookie:{
        expires:Date.now()+ 7*24*60*60*1000, //7days 24 hours 60 min 60 sec 1000msec
        maxAge: 7*24*60*60*1000,
        httpOnly: true, // Secure from cross scripting attacks
    }
};

app.use(session(sessionOptions));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy({ usernameField: "email" }, User.authenticate()));
passport.serializeUser(User.serializeUser()); // Store information related to user (once login)
passport.deserializeUser(User.deserializeUser()); //Unstore information (if logout)

app.use((req,res,next)=>{
    res.locals.success=req.flash("success");
    res.locals.error=req.flash("error");
    res.locals.currUser= req.user;
    next();
});
app.use("/listings",listingRouter);
app.use("/listings/:id/reviews", reviewRouter);
app.use("/",userRouter);

// Privacy and Terms routes
app.get("/privacy",(req,res)=>{
    res.render("privacy.ejs");
});
app.get("/terms",(req,res)=>{
    res.render("terms.ejs");
});

//Handle Error
app.all(/.*/,(req,res,next)=>{  //path-to-regexp
    next(new ExpressError(404, "Page Not Found!"));
});
app.use((err,req,res,next)=>{
    let {statusCode=500, message="Something went wrong"}=err;
    res.status(statusCode).render("error.ejs",{message});
});

app.listen(8080,()=>{
    console.log("Server is listning to port 8080");
});