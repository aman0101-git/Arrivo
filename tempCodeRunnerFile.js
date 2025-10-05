app.all("*",(req,res,next)=>{
    next(new ExpressError (404, "page not found"));
})