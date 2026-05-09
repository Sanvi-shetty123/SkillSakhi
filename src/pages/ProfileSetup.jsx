import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import Input from '../components/Input';
import Button from '../components/Button';
import { Camera, X } from 'lucide-react';

const ProfileSetup = () => {
  const navigate = useNavigate();
  const [skills, setSkills] = useState(['Marketing', 'React']);
  const [skillInput, setSkillInput] = useState('');
  
  const handleAddSkill = (e) => {
    if (e.key === 'Enter' && skillInput.trim() !== '') {
      e.preventDefault();
      if (!skills.includes(skillInput.trim())) {
        setSkills([...skills, skillInput.trim()]);
      }
      setSkillInput('');
    }
  };

  const removeSkill = (skillToRemove) => {
    setSkills(skills.filter(s => s !== skillToRemove));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/'); // Simulate successful setup and go home
  };

  return (
    <AuthLayout 
      title="Complete Your Profile" 
      subtitle="Let others know more about you."
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        
        {/* Profile Image Upload Placeholder */}
        <div className="flex flex-col items-center gap-3">
          <div className="relative w-24 h-24 rounded-full bg-gradient-to-tr from-brand-purple/10 to-brand-pink/10 border-2 border-dashed border-brand-purple/30 flex items-center justify-center group hover:border-brand-purple transition-colors cursor-pointer">
            <Camera size={32} className="text-gray-400 group-hover:text-brand-purple transition-colors" />
            <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="text-white text-xs font-bold">Upload</span>
            </div>
          </div>
          <span className="text-sm font-medium text-gray-500">Profile Photo</span>
        </div>

        {/* Experience Dropdown */}
        <div className="flex flex-col gap-1.5 w-full">
          <label className="text-sm font-semibold text-gray-700 ml-1">Experience Level</label>
          <select className="w-full bg-white/50 backdrop-blur-sm border border-gray-200 focus:border-brand-purple focus:ring-brand-purple/20 rounded-xl py-3 px-4 text-gray-800 focus:outline-none focus:ring-4 transition-all duration-300 shadow-sm appearance-none cursor-pointer">
            <option value="" disabled selected>Select your level</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="expert">Expert</option>
          </select>
        </div>

        {/* Skills Chips */}
        <div className="flex flex-col gap-1.5 w-full">
          <label className="text-sm font-semibold text-gray-700 ml-1">Your Core Skills</label>
          <div className="w-full bg-white/50 backdrop-blur-sm border border-gray-200 focus-within:border-brand-purple focus-within:ring-4 focus-within:ring-brand-purple/20 rounded-xl p-3 flex flex-wrap gap-2 transition-all duration-300 shadow-sm min-h-[50px]">
            {skills.map(skill => (
              <span key={skill} className="bg-brand-purple/10 text-brand-purple px-3 py-1 rounded-lg text-sm font-bold flex items-center gap-1 animate-fade-in-up">
                {skill}
                <button type="button" onClick={() => removeSkill(skill)} className="hover:text-brand-pink focus:outline-none">
                  <X size={14} />
                </button>
              </span>
            ))}
            <input 
              type="text" 
              className="flex-1 min-w-[120px] bg-transparent outline-none text-gray-800 placeholder:text-gray-400 text-sm"
              placeholder="Type & press Enter..."
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={handleAddSkill}
            />
          </div>
        </div>

        {/* Bio */}
        <div className="flex flex-col gap-1.5 w-full">
          <label className="text-sm font-semibold text-gray-700 ml-1">Short Bio</label>
          <textarea 
            rows="3"
            placeholder="Tell us a bit about your journey..."
            className="w-full bg-white/50 backdrop-blur-sm border border-gray-200 focus:border-brand-purple focus:ring-brand-purple/20 rounded-xl py-3 px-4 text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-4 transition-all duration-300 shadow-sm resize-none"
          ></textarea>
        </div>

        <Button type="submit" variant="primary" className="w-full mt-2">
          Complete Setup
        </Button>
      </form>
    </AuthLayout>
  );
};

export default ProfileSetup;
