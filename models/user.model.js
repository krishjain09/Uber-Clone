import mongoose, {Schema} from "mongoose";

const userSchema = new Schema({
    name : {type:String, required:true},
    email: {type:String, required:true, unique:true},
    password : {type:String, required:true},
    phone_number : {type: String,required : true,unique: true, minlength: 10, maxlength: 10},
    token : {type : String}
})

export const User = mongoose.model('User',userSchema)