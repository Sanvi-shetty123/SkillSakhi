import React, { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import Button from '../components/Button';

const Otp = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const phone = location.state?.phone || 'your phone number';
  const isNewUser = location.state?.isNewUser || false;
  
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const inputRefs = useRef([]);

  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  const handleChange = (index, e) => {
    const value = e.target.value;
    if (isNaN(value)) return;
    
    const newOtp = [...otp];
    // Allow only one character
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    // Move to next input if there's a value
    if (value && index < 5 && inputRefs.current[index + 1]) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0 && inputRefs.current[index - 1]) {
      // Move to previous input on backspace if current is empty
      inputRefs.current[index - 1].focus();
    }
  };

  const handleVerify = (e) => {
    e.preventDefault();
    const otpValue = otp.join('');
    if (otpValue.length < 6) {
      setError('Please enter the full 6-digit OTP.');
      return;
    }
    
    setError('');
    // Simulate verification
    if (isNewUser) {
      navigate('/profile-setup');
    } else {
      navigate('/'); // Go home or dashboard for existing user
    }
  };

  return (
    <AuthLayout 
      title="Verify Your Phone" 
      subtitle={`We've sent a 6-digit code to ${phone}`}
    >
      <form onSubmit={handleVerify} className="flex flex-col gap-6">
        <div className="flex justify-between gap-2">
          {otp.map((digit, index) => (
            <input
              key={index}
              type="text"
              inputMode="numeric"
              maxLength={1}
              ref={el => inputRefs.current[index] = el}
              value={digit}
              onChange={e => handleChange(index, e)}
              onKeyDown={e => handleKeyDown(index, e)}
              className="w-12 h-14 md:w-14 md:h-16 text-center text-2xl font-extrabold bg-white/50 backdrop-blur-sm border border-gray-200 rounded-xl focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/20 focus:outline-none transition-all shadow-sm text-gray-800"
            />
          ))}
        </div>
        
        {error && (
          <p className="text-red-500 text-sm font-medium text-center animate-fade-in-up">{error}</p>
        )}

        <Button type="submit" variant="primary" className="w-full mt-4">
          Verify
        </Button>
      </form>

      <div className="mt-8 text-center">
        <p className="text-sm text-gray-600 font-medium">
          Didn't receive the code?{' '}
          <button className="text-brand-purple hover:text-brand-pink transition-colors font-bold ml-1">
            Resend
          </button>
        </p>
        <div className="mt-4">
          <Link to="/login" className="text-sm text-gray-400 hover:text-brand-purple transition-colors">
            Back to login
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
};

export default Otp;
