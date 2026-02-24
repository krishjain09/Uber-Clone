
import { registerUser } from "../repositories/auth.repo.js";
import { hashPassword } from "../utils/password.utils.js";

export async function registerUserService(userData){
     console.log("Printing req in Service layer");
     console.log(userData)
     const {name,email,password,phone_number}=userData
     const hashedPassword = await hashPassword(password);
     const data = await registerUser({name,email,password:hashedPassword,phone_number})
     return data
}