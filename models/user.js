const mongoose= require("mongoose");
const Schema= mongoose.Schema ;
const passportLocalMongoose= require("passport-local-mongoose");

const userSchema= new Schema({ //username and password get automatically from passport-local-mongoose
    firstname: String,
    lastname: String,
    email:{
        type:String,
        required:true,
    },
});
userSchema.plugin(passportLocalMongoose,{ 
    usernameField: "email",     //Change auto username to email
    usernameLowerCase: true,   // Makes email lowercase automatically
    selectFields: "email"      // Only store email (not username)
});
module.exports= mongoose.model("User", userSchema);