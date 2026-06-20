import { UserModel } from "../models/user-schema.js"
import bcrypt from 'bcryptjs';

// User Service - CRUD
export const registerUser = async (userObject)=>{
    try{
        // Hash password before saving
        const salt = await bcrypt.genSalt(10);
        userObject.password = await bcrypt.hash(userObject.password, salt);
        
        const doc = await UserModel.create(userObject);
        return doc;
    }
    catch(err){
        throw err;
    }
}

export const loginUser = async (email, password) => {
    try {
        // Find user by email
        const user = await UserModel.findOne({ email });
        if (!user) {
            return { success: false, message: 'User not found' };
        }
        
        // Check password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return { success: false, message: 'Invalid credentials' };
        }
        
        return { success: true, user };
    } catch (err) {
        throw err;
    }
}
