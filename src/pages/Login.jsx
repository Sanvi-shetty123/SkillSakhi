import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import AuthLayout from '../components/AuthLayout';
import Input from '../components/Input';
import Button from '../components/Button';

import { ArrowRight } from 'lucide-react';

import { auth, db } from '../firebase';

import {
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail
} from "firebase/auth";
import {
  doc,
  getDoc
} from "firebase/firestore";

const Login = () => {

  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleForgotPassword = async () => {

    if (!email) {
      alert("Please enter your email first");
      return;
    }

    try {

      await sendPasswordResetEmail(auth, email);

      alert("Password reset email sent!");

    } catch (err) {

      console.log(err);

      alert(err.message);
    }
  };

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      // LOGIN USER
      const userCredential =
        await signInWithEmailAndPassword(
          auth,
          email,
          password
        );

      const user = userCredential.user;

      // FETCH USER DATA
      const userSnap = await getDoc(
        doc(db, "users", user.uid)
      );

      const userData = userSnap.data();

      // CHECK IF BANNED
      if (userData.status === "banned") {

        alert("Your account has been banned");

        await signOut(auth);

        return;
      }

      // LOGIN SUCCESS
      navigate("/dashboard");

    } catch (err) {

      console.log(err);

      alert(err.message);
    }
  };

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Start your skill-sharing journey today."
    >

      <form
        onSubmit={handleLogin}
        className="flex flex-col gap-5"
      >

        <Input
          label="Email"
          type="email"
          placeholder="example@gmail.com"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <Input
          label="Password"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />
        <div className="text-right -mt-2">

          <button
            type="button"
            onClick={handleForgotPassword}
            className="text-sm text-purple-600 hover:text-pink-500 font-semibold"
          >
            Forgot Password
          </button>

        </div>

        <Button
          type="submit"
          variant="primary"
          className="w-full mt-2 flex justify-center items-center gap-2"
        >
          Login <ArrowRight size={18} />
        </Button>

      </form>

      <div className="mt-8 text-center">

        <p className="text-sm text-gray-600 font-medium">

          don't Have Account an Account?

          <Link
            to="/signup"
            className="text-brand-purple hover:text-brand-pink transition-colors font-bold"
          >
            Sign up
          </Link>

        </p>

      </div>

    </AuthLayout>
  );
};

export default Login;