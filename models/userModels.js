const mongoose = require('mongoose')

//define schema
const userShema = new mongoose.Schema({
    userName:{
    type:String,
    required:[true,'user name is required']     
    },
    userName:{
    type:String,
    required:[true,'user name is required']     
    },
    email:{
    type:String,
    required:[true,'email is required']     
    },
    password:{
    type:String,
    required:[true,'password is required']     
    },
    address:{
    type:Array,     
    },
    phone:{
    type:String,
    required:[true,'phone no  is required']     
    },
    usertype:{
    type:String,
    required:[true,'user type is required'],
    default:'client', 
    enum:['client','admin','vendor','driver']    
    },
    profile:{
    type:String,
    default:'https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png'    
    },
},{timestamps:true})

//exports

module.exports = mongoose.model("User",userShema)