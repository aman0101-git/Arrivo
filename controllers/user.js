const User= require("../models/user.js")

module.exports.renderSignUpForm= (req,res)=>{
    res.render("users/signup.ejs");
};

module.exports.signUp= async(req,res)=>{
    try{
        let{firstname,lastname,email,password}= req.body;
        const newUser= new User({firstname, lastname, email, username: email });
        const registeredUser= await User.register(newUser, password);
        console.log(registeredUser);

        req.login(registeredUser, (err)=>{
            if(err){
                return next(err);
            }
            req.flash("success","Welcome to Arrivo!");
            res.redirect("/listings");
        })
    }catch(err){
        req.flash("error", err.message);
        res.redirect("/signup");
    }    
};

module.exports.renderLoginForm= (req,res)=>{
    res.render("users/login.ejs");
};

module.exports.login= async (req,res)=>{
    req.flash("success","Welcome Back to Arrivo!");
    let redirectUrl= res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
};

module.exports.logout= (req,res)=>{
    req.logout((err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","You are Logged out");
        res.redirect("/listings");
    })
};