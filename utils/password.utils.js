import bcrypt from "bcryptjs";

export async function hashPassword(password){
    const hashedPass = await bcrypt.hash(password,10);
    return hashedPass;
}

export async function comparePassword(password,hashedPass){
    const isMatch = await bcrypt.compare(password,hashedPass)
    return isMatch;
}