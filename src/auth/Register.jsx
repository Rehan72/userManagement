import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Eye, EyeOff, Lock, Mail, User, Check, X, ChevronDown, AlertTriangle, Phone, Github, Twitter, Facebook } from 'lucide-react';
import { toast } from '../lib/utils';
import { useAuthStore } from '../stores';
import loginImage from '../assets/login-image.svg';

const Register = () => {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phoneNumber: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [focusedField, setFocusedField] = useState(null);
  const [passwordChecklistOpen, setPasswordChecklistOpen] = useState(false);
  const [hibpCheck, setHibpCheck] = useState(null);
  const [passwordsMatch, setPasswordsMatch] = useState(false);

  const validatePassword = (password) => {
    const errors = [];
    if (!/[a-z]/.test(password)) {
      errors.push('lowercase letter');
    }
    if (!/[A-Z]/.test(password)) {
      errors.push('uppercase letter');
    }
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      errors.push('special character');
    }
    if (password.length < 8) {
      errors.push('minimum 8 characters');
    }
    return errors;
  };

  const checkHIBP = async (password) => {
    const hashBuffer = await crypto.subtle.digest('SHA-1', new TextEncoder().encode(password));
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('').toUpperCase();
    const prefix = hashHex.slice(0, 5);
    const suffix = hashHex.slice(5);

    try {
      const response = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`);
      const data = await response.text();
      const lines = data.split('\n');
      const found = lines.some(line => line.split(':')[0] === suffix);
      setHibpCheck(found ? 'breached' : 'safe');
    } catch {
      setHibpCheck('error');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (name === 'password') {
      const passwordErrors = validatePassword(value);
      setErrors(prev => ({
        ...prev,
        password: passwordErrors.length > 0 ? `Password must contain: ${passwordErrors.join(', ')}` : ''
      }));
      if (value.length >= 8) {
        checkHIBP(value);
      } else {
        setHibpCheck(null);
      }
      if (formData.confirmPassword) {
        setPasswordsMatch(value === formData.confirmPassword);
      }
      setPasswordChecklistOpen(value.length > 0);
    }

    if (name === 'confirmPassword') {
      setPasswordsMatch(value === formData.password);
      setErrors(prev => ({
        ...prev,
        confirmPassword: value !== formData.password ? 'Passwords do not match' : ''
      }));
    }
  };

  const handleSubmit = async () => {
    const newErrors = {};

    const passwordErrors = validatePassword(formData.password);
    if (passwordErrors.length > 0) {
      newErrors.password = `Password must contain: ${passwordErrors.join(', ')}`;
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phoneNumber.replace(/\D/g, ''))) {
      newErrors.phoneNumber = 'Phone number must be 10 digits';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      const registerData = {
        name: formData.name,
        email: formData.email,
        phoneNumber: formData.phoneNumber,
        password: formData.password,
        confirmPassword: formData.confirmPassword
      };

      try {
        const response = await fetch('http://localhost:3000/api/users/register', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(registerData),
        });

        const data = await response.json();

        if (response.ok) {
          toast.success('Registration successful!', { duration: 3000 });
          login(data.user || { email: formData.email, name: formData.name }, data.token);
          navigate('/dashboard');
        } else {
          toast.error(data.error || data.message || 'Registration failed', { duration: 4000 });
        }
      } catch (error) {
        console.error('Registration error:', error);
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
          className="w-full max-w-2xl relative z-10"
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
                Create Account
              </CardTitle>
              <CardDescription className="animate-fadeInUp text-gray-600" style={{ animationDelay: '0.6s' }}>
                Sign up to get started
              </CardDescription>
            </CardHeader>

            <CardContent className="px-6 pb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <motion.div className="space-y-2" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.6 }}>
                  <Label htmlFor="name" className="font-medium flex items-center gap-2 text-gray-700">
                    <User className="w-4 h-4" />
                    Full Name
                  </Label>
                  <div className="relative group">
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleInputChange}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                      className={`pl-4 bg-white/70 backdrop-blur-sm border-white/30 text-gray-900 placeholder:text-gray-500 focus:bg-white/90 transition-all duration-300 group-hover:shadow-md focus-visible:border-indigo-500 focus-visible:ring-0 ${
                        errors.name
                          ? 'border-red-500 focus:border-red-500 focus-visible:border-red-500'
                          : focusedField === 'name'
                          ? 'border-indigo-500 border-l-4 border-l-indigo-500'
                          : 'focus:border-indigo-500'
                      }`}
                    />
                    <div className={`absolute inset-0 rounded-md transition-opacity duration-300 pointer-events-none ${
                      errors.name
                        ? 'bg-gradient-to-r from-red-500/10 to-red-500/10 opacity-100'
                        : 'bg-gradient-to-r from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100'
                    }`}></div>
                  </div>
                </motion.div>

                <motion.div className="space-y-2" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.6 }}>
                  <Label htmlFor="phoneNumber" className="text-gray-700 font-medium flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    Phone Number
                  </Label>
                  <div className="relative group">
                    <Input
                      id="phoneNumber"
                      name="phoneNumber"
                      type="tel"
                      placeholder="1234567890"
                      value={formData.phoneNumber}
                      onChange={handleInputChange}
                      onFocus={() => setFocusedField('phoneNumber')}
                      onBlur={() => setFocusedField(null)}
                      className={`pl-4 bg-white/70 backdrop-blur-sm border-white/30 text-gray-900 placeholder:text-gray-500 focus:bg-white/90 transition-all duration-300 group-hover:shadow-md focus-visible:border-indigo-500 focus-visible:ring-0 ${
                        errors.phoneNumber
                          ? 'border-red-500 focus:border-red-500 focus-visible:border-red-500'
                          : focusedField === 'phoneNumber'
                          ? 'border-indigo-500 border-l-4 border-l-indigo-500'
                          : 'focus:border-indigo-500'
                      }`}
                    />
                    <div className={`absolute inset-0 rounded-md transition-opacity duration-300 pointer-events-none ${
                      errors.phoneNumber
                        ? 'bg-gradient-to-r from-red-500/10 to-red-500/10 opacity-100'
                        : 'bg-gradient-to-r from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100'
                    }`}></div>
                  </div>
                </motion.div>

                <motion.div className="space-y-2 md:col-span-2" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0, duration: 0.6 }}>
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

                <motion.div className="space-y-2 md:col-span-2" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.6 }}>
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
                      onFocus={() => {
                        setFocusedField('password');
                        setPasswordChecklistOpen(true);
                      }}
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
                  {formData.password && (
                    <div className="mt-2">
                      <button
                        type="button"
                        onClick={() => setPasswordChecklistOpen(!passwordChecklistOpen)}
                        className="flex items-center text-sm text-gray-600 hover:text-indigo-600 transition-colors"
                      >
                        <ChevronDown className={`w-4 h-4 mr-1 transition-transform ${passwordChecklistOpen ? 'rotate-180' : ''}`} />
                        Password Requirements
                      </button>
                      {passwordChecklistOpen && (
                        <ul className="mt-2 space-y-1 text-sm">
                          <li className="flex items-center">
                            {/[a-z]/.test(formData.password) ? <Check className="w-4 h-4 text-green-500 mr-2" /> : <X className="w-4 h-4 text-red-500 mr-2" />}
                            Lowercase letter
                          </li>
                          <li className="flex items-center">
                            {/[A-Z]/.test(formData.password) ? <Check className="w-4 h-4 text-green-500 mr-2" /> : <X className="w-4 h-4 text-red-500 mr-2" />}
                            Uppercase letter
                          </li>
                          <li className="flex items-center">
                            {/[!@#$%^&*(),.?":{}|<>]/.test(formData.password) ? <Check className="w-4 h-4 text-green-500 mr-2" /> : <X className="w-4 h-4 text-red-500 mr-2" />}
                            Special character
                          </li>
                          <li className="flex items-center">
                            {formData.password.length >= 8 ? <Check className="w-4 h-4 text-green-500 mr-2" /> : <X className="w-4 h-4 text-red-500 mr-2" />}
                            Minimum 8 characters
                          </li>
                          <li className="flex items-center">
                            {hibpCheck === 'safe' ? <Check className="w-4 h-4 text-green-500 mr-2" /> : hibpCheck === 'breached' ? <AlertTriangle className="w-4 h-4 text-yellow-500 mr-2" /> : <div className="w-4 h-4 mr-2 border rounded-full border-gray-300" />}
                            {hibpCheck === 'breached' ? 'Found in data breaches' : hibpCheck === 'safe' ? 'Not found in data breaches' : 'Checking...'}
                          </li>
                        </ul>
                      )}
                    </div>
                  )}
                </motion.div>

                <motion.div className="space-y-2 md:col-span-2" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.6 }}>
                  <Label htmlFor="confirmPassword" className="text-gray-700 font-medium flex items-center gap-2">
                    <Lock className="w-4 h-4" />
                    Confirm Password
                  </Label>
                  <div className="relative group">
                    <Input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      placeholder="••••••••"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      onFocus={() => setFocusedField('confirmPassword')}
                      onBlur={() => setFocusedField(null)}
                      className={`pl-4 bg-white/70 backdrop-blur-sm border-white/30 text-gray-900 placeholder:text-gray-500 focus:bg-white/90 transition-all duration-300 group-hover:shadow-md focus-visible:border-indigo-500 focus-visible:ring-0 ${
                        errors.confirmPassword
                          ? 'border-red-500 focus:border-red-500 focus-visible:border-red-500'
                          : focusedField === 'confirmPassword'
                          ? 'border-indigo-500 border-l-4 border-l-indigo-500'
                          : 'focus:border-indigo-500'
                      }`}
                    />
                    <div className={`absolute inset-0 rounded-md transition-opacity duration-300 pointer-events-none ${
                      errors.confirmPassword
                        ? 'bg-gradient-to-r from-red-500/10 to-red-500/10 opacity-100'
                        : 'bg-gradient-to-r from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100'
                    }`}></div>
                  </div>
                  {formData.confirmPassword && (
                    <div className="flex items-center mt-1">
                      {passwordsMatch ? <Check className="w-4 h-4 text-green-500 mr-2" /> : <X className="w-4 h-4 text-red-500 mr-2" />}
                      <span className={`text-sm ${passwordsMatch ? 'text-green-600' : 'text-red-600'}`}>
                        {passwordsMatch ? 'Passwords match' : 'Passwords do not match'}
                      </span>
                    </div>
                  )}
                </motion.div>
              </div>

              <div className="mt-6 animate-fadeInUp" style={{ animationDelay: '1.4s' }}>
                <Button
                  type="button"
                  onClick={handleSubmit}
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700 font-semibold py-6 transition-all duration-300 transform hover:scale-105 hover:shadow-lg relative overflow-hidden group"
                >
                  <span className="relative z-10">Create Account</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </Button>
              </div>

              <div className="mt-6 text-center animate-fadeInUp" style={{ animationDelay: '1.6s' }}>
                <Link
                  to="/login"
                  className="text-gray-600 hover:text-indigo-600 font-medium transition-colors duration-200 hover:scale-105 inline-block"
                >
                  Already have an account? <span className="underline font-semibold">Sign In</span>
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

export default Register;