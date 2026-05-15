import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import Input from '../components/Input';
import Button from '../components/Button';
import { X } from 'lucide-react';
import { auth, db } from "../firebase";
import { doc, setDoc } from "firebase/firestore";

const ProfileSetup = () => {
  const navigate = useNavigate();
  const [skills, setSkills] = useState(['Marketing', 'React']);
  const [skillInput, setSkillInput] = useState('');
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [experience, setExperience] = useState("");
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

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const user = auth.currentUser;

      if (!user) {
        alert("User not logged in");
        return;
      }

      await setDoc(
        doc(db, "users", user.uid),
        {
          bio,
          experience,
          "skills-teach": skills
        },
        { merge: true }
      );

      console.log("Profile updated successfully");

      navigate("/dashboard");

    } catch (err) {

      console.log("PROFILE ERROR:", err);

      alert(err.message);
    }
  };

  return (
    <AuthLayout
      title="Complete Your Profile"
      subtitle="Let others know more about you."
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">

        {/* Experience Dropdown */}
        <div className="flex flex-col gap-1.5 w-full">
          <label className="text-sm font-semibold text-gray-700 ml-1">Experience Level</label>
          <select
            value={experience}
            onChange={(e) =>
              setExperience(e.target.value)
            }
            className="w-full bg-white/50 backdrop-blur-sm border border-gray-200 focus:border-brand-purple focus:ring-brand-purple/20 rounded-xl py-3 px-4 text-gray-800 focus:outline-none focus:ring-4 transition-all duration-300 shadow-sm appearance-none cursor-pointer"
          >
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
            value={bio}
            onChange={(e) =>
              setBio(e.target.value)
            }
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
