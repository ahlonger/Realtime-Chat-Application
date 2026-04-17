import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required : true,
        unique : true,
        trim:true,
        lowercase:true
    },
    hashedPassword: {
        type:String,
        requied : true,
    },
    email : {
        type:String,
        requied : true,
        unique : true,
        lowercase:true,
        trim:true
    },
    displayName:{
        type:String,
        requied : true,
        trim:true,
    },
    avatarUrl : {
        type:String,//link cdn để hiển thị hình

    },
    avatarId:{
        type:String,
    },
    bio:{
        type:String,
        maxlength:500,
    },
    phone:{
        type:String,
        sparse:true,
    },
    },
    {
        timestamps:true,
    }
)
const User = mongoose.model("User",userSchema);
export default User;