
import { checkEmailAndPhoneNoExists, getHashedPassword, registerUser } from "../repositories/auth.repo.js";
import { ConflictError, NotFoundError, Unauthorized } from "../utils/errors.js";
import { comparePassword, hashPassword } from "../utils/password.utils.js";
import crypto from 'crypto'

export async function registerUserService(userData){
     const {name,email,password,phone_number}=userData
     const hashedPassword = await hashPassword(password);
     const data = await registerUser({name,email,password:hashedPassword,phone_number})
     return data;
}

export async function loginUserService(userData){
     const {email,password,phone_number}=userData
     //Step 1 . Check if email and phone number exists else ask user to register
     const existingUser = await checkEmailAndPhoneNoExists(email,phone_number)

     if(!existingUser){
          throw new NotFoundError("User does not exists. Please register")
     }

     //Step 2: Check Pass
     const hash = await getHashedPassword(email)
     const validUser = await comparePassword(password,hash)
     if(!validUser){
          throw new Unauthorized("Please enter correct password")
     }

     //Step 3: Generate token
     const token = crypto.randomBytes(16).toString('hex');
     existingUser.token = token;
     await existingUser.save();

     return existingUser;
}