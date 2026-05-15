import React, { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import Button from '../components/Button';
import { auth, db } from '../firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';


const Otp = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const phone = location.state?.phone || 'your phone number';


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

  const handleVerify = async (e) => {
    e.preventDefault();

    const code = otp.join("");

    if (code.length < 6) {
      setError("Enter full OTP");
      return;
    }

    try {
      const result = await window.confirmationResult.confirm(code);
      const user = result.user;

      const userRef = doc(db, "users", user.uid);
      const snap = await getDoc(userRef);

      if (!snap.exists()) {
        await setDoc(userRef, {
          uid: user.uid,
          name: location.state?.name || "",
          phone: user.phoneNumber,
          role: "user",
          status: "active",
          points: 0,
          "skills-teach": location.state?.teachSkills
            ? location.state.teachSkills.split(",")
            : [],
          "skills-learn": location.state?.learnSkills
            ? location.state.learnSkills.split(",")
            : []
        });

        // 🔥 CHANGE HERE (IMPORTANT)
        navigate('/profile-setup');

      } else {
        navigate('/dashboard');
      }

    } catch (err) {
      console.log("FULL OTP ERROR:", err);
      alert(err.message);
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
