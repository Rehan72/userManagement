import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Eye, EyeOff, Lock, Mail, Github, Twitter, Facebook } from 'lucide-react';
import { toast } from '../lib/utils';
import { useAuthStore } from '../stores';
import loginImage from '../assets/login-image.svg';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [focusedField, setFocusedField] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      const loginData = {
        email: formData.email,
        password: formData.password
      };

      try {
        const response = await fetch('http://localhost:3000/api/users/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(loginData),
        });

        const data = await response.json();

        if (response.ok) {
          toast.success('Login successful!', { duration: 3000 });
          login(data.user || { email: formData.email }, data.token);
          navigate('/dashboard');
        } else {
          toast.error(data.error || data.message || 'Login failed', { duration: 4000 });
        }
      } catch (error) {
        console.error('Login error:', error);
        toast.error('Network error. Please try again.', { duration: 4000 });
      }
    } else {
      const firstError = Object.values(newErrors)[0];
      toast.error(firstError, { duration: 4000 });
    }
  };

  const handleSocialLogin = (provider) => {
    console.log(`Login with ${provider}`);
    toast.error(`Login with ${provider} not implemented yet.`, { duration: 4000 });
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="w-full flex items-center justify-center p-4">
        <motion.div
          className="w-full max-w-md relative z-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="backdrop-blur-2xl border shadow-2xl overflow-hidden bg-white/30 border-white/20">
            {/* Header Image */}
            <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600 relative overflow-hidden backdrop-blur-sm bg-opacity-80">
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-white/20 rounded-full backdrop-blur-sm flex items-center justify-center animate-pulse">
                  <Lock className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="absolute top-4 left-4 w-8 h-8 border-2 border-white/30 rounded-full animate-spin" style={{ animationDuration: '8s' }}></div>
              <div className="absolute bottom-4 right-4 w-6 h-6 border-2 border-white/30 rounded-full animate-spin" style={{ animationDuration: '6s', animationDirection: 'reverse' }}></div>
            </div>

            <CardHeader className="space-y-1 text-center -mt-8 relative z-10">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white shadow-lg flex items-center justify-center animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
                <Lock className="w-8 h-8 text-indigo-600" />
              </div>
              <CardTitle className="text-2xl font-bold animate-fadeInUp text-gray-800" style={{ animationDelay: '0.4s' }}>
                Welcome Back
              </CardTitle>
              <CardDescription className="animate-fadeInUp text-gray-600" style={{ animationDelay: '0.6s' }}>
                Enter your credentials to access your account
              </CardDescription>
            </CardHeader>

            <CardContent className="px-6 pb-6">
              <div className="space-y-4">
                <motion.div className="space-y-2" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.6 }}>
                  <Label htmlFor="email" className="text-gray-700 font-medium flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    Email
                  </Label>
                  <div className="relative group">
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      className={`pl-4 bg-white/70 backdrop-blur-sm border-white/30 text-gray-900 placeholder:text-gray-500 focus:bg-white/90 transition-all duration-300 group-hover:shadow-md focus-visible:border-indigo-500 focus-visible:ring-0 ${
                        errors.email
                          ? 'border-red-500 focus:border-red-500 focus-visible:border-red-500'
                          : focusedField === 'email'
                          ? 'border-indigo-500 border-l-4 border-l-indigo-500'
                          : 'focus:border-indigo-500'
                      }`}
                    />
                    <div className={`absolute inset-0 rounded-md transition-opacity duration-300 pointer-events-none ${
                      errors.email
                        ? 'bg-gradient-to-r from-red-500/10 to-red-500/10 opacity-100'
                        : 'bg-gradient-to-r from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100'
                    }`}></div>
                  </div>
                </motion.div>

                <div className="space-y-2 animate-fadeInUp" style={{ animationDelay: '1.0s' }}>
                  <Label htmlFor="password" className="text-gray-700 font-medium flex items-center gap-2">
                    <Lock className="w-4 h-4" />
                    Password
                  </Label>
                  <div className="relative group">
                    <Input
                      id="password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={handleInputChange}
                      onFocus={() => setFocusedField('password')}
                      onBlur={() => setFocusedField(null)}
                      className={`pl-4 pr-12 bg-white/70 backdrop-blur-sm border-white/30 text-gray-900 placeholder:text-gray-500 focus:bg-white/90 transition-all duration-300 group-hover:shadow-md focus-visible:border-indigo-500 focus-visible:ring-0 ${
                        errors.password
                          ? 'border-red-500 focus:border-red-500 focus-visible:border-red-500'
                          : focusedField === 'password'
                          ? 'border-indigo-500 border-l-4 border-l-indigo-500'
                          : 'focus:border-indigo-500'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-indigo-600 transition-colors duration-200 hover:scale-110"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                    <div className={`absolute inset-0 rounded-md transition-opacity duration-300 pointer-events-none ${
                      errors.password
                        ? 'bg-gradient-to-r from-red-500/10 to-red-500/10 opacity-100'
                        : 'bg-gradient-to-r from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100'
                    }`}></div>
                  </div>
                </div>

                <div className="animate-fadeInUp" style={{ animationDelay: '1.2s' }}>
                  <Button
                    type="button"
                    onClick={handleSubmit}
                    className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700 font-semibold py-6 transition-all duration-300 transform hover:scale-105 hover:shadow-lg relative overflow-hidden group"
                  >
                    <span className="relative z-10">Sign In</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </Button>
                </div>
              </div>

              <div className="mt-6 text-center animate-fadeInUp" style={{ animationDelay: '1.4s' }}>
                <Link
                  to="/register"
                  className="text-gray-600 hover:text-indigo-600 font-medium transition-colors duration-200 hover:scale-105 inline-block"
                >
                  Don't have an account? <span className="underline font-semibold">Sign Up</span>
                </Link>
              </div>

              <div className="mt-6">
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white/70 text-gray-500">Or continue with</span>
                </div>
              </div>

              <div className="flex justify-center space-x-4 mb-6">
                {[
                  {
                    name: "GitHub",
                    icon: <Github className="h-5 w-5" />,
                    bgColor: "bg-black/20",
                    textColor: "text-gray-900",
                    href: "#",
                    onClick: () => handleSocialLogin("github")
                  },
                  {
                    name: "Twitter",
                    icon: <Twitter className="h-5 w-5" />,
                    bgColor: "bg-blue-500/20",
                    textColor: "text-blue-600",
                    href: "#",
                    onClick: () => handleSocialLogin("twitter")
                  },
                  {
                    name: "Facebook",
                    icon: <Facebook className="h-5 w-5" />,
                    bgColor: "bg-blue-700/20",
                    textColor: "text-blue-700",
                    href: "#",
                    onClick: () => handleSocialLogin("facebook")
                  },
                  {
                    name: "Gmail",
                    icon: <Mail className="h-5 w-5" />,
                    bgColor: "bg-red-500/20",
                    textColor: "text-red-600",
                    href: "#",
                    onClick: () => handleSocialLogin("gmail")
                  }
                ].map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className={`
                      p-3 rounded-xl backdrop-blur-sm
                      border border-white/20
                      shadow-lg hover:shadow-xl
                      transition-all duration-300 ease-in-out
                      transform hover:scale-110
                      ${social.bgColor}
                      ${social.textColor}
                      hover:brightness-110
                    `}
                    onClick={(e) => {
                      e.preventDefault();
                      social.onClick();
                    }}
                    aria-label={`Sign in with ${social.name}`}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;