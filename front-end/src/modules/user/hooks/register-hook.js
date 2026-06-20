import {useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import { registerSchema } from '../validation/register-schema';
import { registerApiCall } from '../api/user-api';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const useRegister = ()=>{
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const navigate = useNavigate();
    
    const {register, handleSubmit, formState:{errors}, reset} = useForm({
        resolver : zodResolver(registerSchema),
        defaultValues:{
            email:'',
            password:'',
            name:''
        }
    });
    
    const doSubmit = async (formData)=>{
        setLoading(true);
        setMessage('');
        try{
            const response = await registerApiCall(formData);
            if(response.data.success){
                setMessage('Registration successful! Redirecting to login...');
                reset();
                setTimeout(() => {
                    navigate('/login');
                }, 2000);
            } else {
                setMessage(response.data.error || 'Registration failed');
            }
        }
        catch(err){
            const errorMessage = err.response?.data?.error || 'Registration failed. Please try again.';
            setMessage(errorMessage);
            console.log('Registration Error:', err);
        } finally {
            setLoading(false);
        }
    }
    
    return {doSubmit, register, handleSubmit, errors, loading, message, reset};
}
