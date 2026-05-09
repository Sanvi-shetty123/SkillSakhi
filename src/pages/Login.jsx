import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import Input from '../components/Input';
import Button from '../components/Button';
import { ArrowRight } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (!phone || phone.length < 10) {
      setError('Please enter a valid phone number.');
      return;
    }
    setError('');
    // Simulate sending OTP
    navigate('/verify-otp', { state: { phone, isNewUser: false } });
  };

  return (
    <AuthLayout 
      title="Welcome Back, Sister" 
      subtitle="Enter your phone number to log in."
    >
      <form onSubmit={handleLogin} className="flex flex-col gap-5">
        <Input 
          label="Phone Number" 
          type="tel" 
          placeholder="+1 (555) 000-0000" 
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          error={error}
        />
        
        <Button type="submit" variant="primary" className="w-full mt-2 flex justify-center items-center gap-2">
          Send OTP <ArrowRight size={18} />
        </Button>
      </form>

      <div className="mt-8 text-center">
        <p className="text-sm text-gray-600 font-medium">
          Don't have an account?{' '}
          <Link to="/signup" className="text-brand-purple hover:text-brand-pink transition-colors font-bold">
            Sign up here
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
};

export default Login;
