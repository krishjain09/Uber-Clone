import {User} from "../models/user.model.js";
import { ConflictError } from "../utils/errors.js";

export async function registerUser(userData){
    const {name,password,email,phone_number} = userData;
    const existingUser = await User.findOne({email})
    if(existingUser){
        throw new ConflictError("User already exists. Please login")
    }
    const newUser = new User({
        name,
        email,
        password,
        phone_number
    });

    await newUser.save()
    return newUser;
}


export async function checkEmailAndPhoneNoExists(email,phone_number){
    return await User.findOne({email:email,phone_number: phone_number})
}

export async function getHashedPassword(email){
    const user = await User.findOne({email});
    return user.password;
}