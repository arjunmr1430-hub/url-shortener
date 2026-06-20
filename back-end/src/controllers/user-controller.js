import { registerUser, loginUser } from "../services/user-service.js";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const home = (request, response)=>{
    response.send('<h1>URL Shortener Project </h1>');
}

export const login = async (request, response)=>{
    const { email, password } = request.body;
    try {
        const result = await loginUser(email, password);
        if (result.success) {
            const token = jwt.sign(
                { userId: result.user._id, email: result.user.email },
                process.env.JWT_SECRET || 'your-secret-key',
                { expiresIn: '24h' }
            );
            response.json({
                success: true,
                message: 'Login successful',
                token,
                user: {
                    id: result.user._id,
                    email: result.user.email,
                    name: result.user.name
                }
            });
        } else {
            response.status(401).json({ success: false, message: result.message });
        }
    } catch (err) {
        response.status(500).json({ success: false, message: 'Server error', error: err.message });
        console.log('Login error:', err);
    }
}

export const register = async (request, response)=>{
    const userInfo = request.body;
    try{
        const doc = await registerUser(userInfo);
        response.json({success: true, message:'Register Successfully', id: doc._id});
    }
    catch(err){
        if (err.code === 11000) {
            response.status(400).json({success: false, error:'Email already exists'});
        } else {
            response.status(500).json({success: false, error:'Something went wrong during registration', details: err.message});
        }
        console.log('Register Fail ', err);
    }
}
