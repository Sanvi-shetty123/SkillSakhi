import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import Input from '../components/Input';
import Button from '../components/Button';
import { ArrowRight } from 'lucide-react';

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    teachSkills: '',
    learnSkills: '',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Name is required.';
    if (!formData.phone || formData.phone.length < 10) newErrors.phone = 'Valid phone number is required.';
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setErrors({});
    // Simulate sending OTP for new user
    navigate('/verify-otp', { state: { phone: formData.phone, isNewUser: true } });
  };

  return (
    <AuthLayout 
      title="Join SkillSakhi" 
      subtitle="Create your account to start exchanging skills."
    >
      <form onSubmit={handleSignup} className="flex flex-col gap-4">
        <Input 
          label="Full Name" 
          name="name"
          placeholder="Jane Doe" 
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
        />
        <Input 
          label="Phone Number" 
          name="phone"
          type="tel" 
          placeholder="+1 (555) 000-0000" 
          value={formData.phone}
          onChange={handleChange}
          error={errors.phone}
        />
        <Input 
          label="Skills you can teach" 
          name="teachSkills"
          placeholder="e.g., Python, Marketing, Yoga" 
          value={formData.teachSkills}
          onChange={handleChange}
        />
        <Input 
          label="Skills you want to learn" 
          name="learnSkills"
          placeholder="e.g., UI Design, Finance" 
          value={formData.learnSkills}
          onChange={handleChange}
        />
        
        <Button type="submit" variant="primary" className="w-full mt-4 flex justify-center items-center gap-2">
          Create Account <ArrowRight size={18} />
        </Button>
      </form>

      <div className="mt-8 text-center">
        <p className="text-sm text-gray-600 font-medium">
          Already have an account?{' '}
          <Link to="/login" className="text-brand-purple hover:text-brand-pink transition-colors font-bold">
            Log in here
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
};

export default Signup;
