import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema } from '../validation/login-schema';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiClient } from '../../../shared/services/api-client';

export const useLogin = () => {
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const navigate = useNavigate();
    
    const { register, handleSubmit, formState: { errors }, reset } = useForm({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: '',
            password: ''
        }
    });
    
    const doSubmit = async (formData) => {
        setLoading(true);
        setMessage('');
        try {
            const response = await apiClient.post('/login', formData);
            if (response.data.success) {
                // Store token in localStorage
                localStorage.setItem('token', response.data.token);
                localStorage.setItem('user', JSON.stringify(response.data.user));
                
                setMessage('Login successful! Redirecting...');
                reset();
                setTimeout(() => {
                    navigate('/url-shortener');
                }, 1500);
            } else {
                setMessage(response.data.message || 'Login failed');
            }
        } catch (err) {
            const errorMessage = err.response?.data?.message || 'Login failed. Please try again.';
            setMessage(errorMessage);
            console.log('Login Error:', err);
        } finally {
            setLoading(false);
        }
    };
    
    return { doSubmit, register, handleSubmit, errors, loading, message, reset };
};