import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import Input from '../components/Input';
import Button from '../components/Button';
import { ArrowRight } from 'lucide-react';
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../firebase";
import { doc, setDoc } from "firebase/firestore";


const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    teachSkills: '',
    learnSkills: '',
  });
  const [errors, setErrors] = useState({});
  // NAME SHOULD CONTAIN ONLY LETTERS
  const nameRegex = /^[A-Za-z\s]+$/;

  // PASSWORD:
  // Minimum 8 chars
  // At least 1 uppercase
  // At least 1 lowercase
  // At least 1 number
  // At least 1 special character
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSignup = async (e) => {
    e.preventDefault();
    // CLEAR OLD ERRORS
    setErrors({});

    // NAME VALIDATION
    if (!nameRegex.test(formData.name)) {
      alert("Name should contain only letters");
      return;
    }

    // PASSWORD VALIDATION
    if (!passwordRegex.test(formData.password)) {
      alert(
        "Password must contain uppercase, lowercase, number, special character and minimum 8 characters"
      );
      return;
    }

    // CONVERT SKILLS INTO ARRAYS
    const teachSkillsArray = formData.teachSkills
      .split(",")
      .map((skill) => skill.trim().toLowerCase());

    const learnSkillsArray = formData.learnSkills
      .split(",")
      .map((skill) => skill.trim().toLowerCase());

    // CHECK SAME SKILLS
    const commonSkills = teachSkillsArray.filter((skill) =>
      learnSkillsArray.includes(skill)
    );

    if (commonSkills.length > 0) {
      alert("Skills to teach and learn cannot be the same");
      return;
    }

    try {
      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          formData.email,
          formData.password
        );

      const user = userCredential.user;

      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        name: formData.name,
        email: formData.email,

        role: "user",
        status: "active",
        points: 0,

        "skills-teach": teachSkillsArray,

        "skills-learn": learnSkillsArray
      });

      navigate("/profile-setup");
    } catch (err) {
      console.log(err);
      alert(err.message);
    }
  };
  return (
    <AuthLayout
      title="Create Your Account"
      subtitle="Start your skill-sharing journey today."
    >
      <form onSubmit={handleSignup} className="flex flex-col gap-4">
        <Input
          label="Full Name"
          name="name"
          placeholder="Enter your full name"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
        />
        <Input
          label="Email"
          name="email"
          type="email"
          placeholder="example@gmail.com"
          value={formData.email}
          onChange={handleChange}
        />

        <Input
          label="Password"
          name="password"
          type="password"
          placeholder="Min 8 chars with Aa1@"
          value={formData.password}
          onChange={handleChange}
        />
        <Input
          label="Skills Teach"
          name="teachSkills"
          placeholder="e.g., Python, Marketing, Yoga"
          value={formData.teachSkills}
          onChange={handleChange}
        />
        <Input
          label="Skills Learn"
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
          Already Have an Account? {' '}
          <Link to="/login" className="text-brand-purple hover:text-brand-pink transition-colors font-bold">
            Login
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
};

export default Signup;
