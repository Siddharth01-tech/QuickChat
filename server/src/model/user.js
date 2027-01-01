const mongoose=require('mongoose');

const userschema= new mongoose.Schema(
    {
       Username:{
            type:String,
            required:true,
            unique:true,
        },
        email:{
            type:String,
            required:true,
            unique:true
        },
        fullName:{
            type:String,
            required:true,
            uniquie:true,
        },
        password:{
            type:String,
            required:true,
            uniquie:true,
        }
    }

)
   