import {User} from "../models/user.model.js";

export async function registerUser(userData){
    const {name,password,email,phone_number} = userData;
    const existingUser = await User.findOne({email})
    if(existingUser){
        throw new Error("User already exists. Please login")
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