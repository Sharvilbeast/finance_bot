import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';

const RegistrationForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    experienceLevel: '',
    financialGoals: [],
    agreeToTerms: false
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const experienceLevels = [
    { value: 'beginner', label: 'Beginner - New to financial planning' },
    { value: 'intermediate', label: 'Intermediate - Some financial knowledge' },
    { value: 'advanced', label: 'Advanced - Experienced with investments' },
    { value: 'expert', label: 'Expert - Professional financial background' }
  ];

  const financialGoalOptions = [
    { id: 'retirement', label: 'Retirement Planning', description: 'Long-term savings and investment strategies' },
    { id: 'budgeting', label: 'Budgeting & Expense Management', description: 'Track spending and optimize finances' },
    { id: 'investing', label: 'Investment Portfolio', description: 'Build and manage investment portfolio' },
    { id: 'debt', label: 'Debt Management', description: 'Pay off loans and credit card debt' },
    { id: 'emergency', label: 'Emergency Fund', description: 'Build financial safety net' },
    { id: 'homebuying', label: 'Home Buying', description: 'Save for down payment and mortgage' }
  ];

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex?.test(email);
  };

  const getPasswordStrength = (password) => {
    let strength = 0;
    if (password?.length >= 8) strength++;
    if (/[A-Z]/?.test(password)) strength++;
    if (/[a-z]/?.test(password)) strength++;
    if (/[0-9]/?.test(password)) strength++;
    if (/[^A-Za-z0-9]/?.test(password)) strength++;
    return strength;
  };

  const getPasswordStrengthText = (strength) => {
    switch (strength) {
      case 0:
      case 1: return { text: 'Weak', color: 'text-destructive' };
      case 2: return { text: 'Fair', color: 'text-warning' };
      case 3: return { text: 'Good', color: 'text-accent' };
      case 4:
      case 5: return { text: 'Strong', color: 'text-success' };
      default: return { text: '', color: '' };
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }

    // Real-time email validation
    if (field === 'email' && value && !validateEmail(value)) {
      setErrors(prev => ({ ...prev, email: 'Please enter a valid email address' }));
    }
  };

  const handleGoalToggle = (goalId) => {
    setFormData(prev => ({
      ...prev,
      financialGoals: prev?.financialGoals?.includes(goalId)
        ? prev?.financialGoals?.filter(id => id !== goalId)
        : [...prev?.financialGoals, goalId]
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.email) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData?.password) {
      newErrors.password = 'Password is required';
    } else if (formData?.password?.length < 8) {
      newErrors.password = 'Password must be at least 8 characters long';
    }

    if (!formData?.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData?.password !== formData?.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!formData?.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);

    // Mock registration process
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setShowSuccess(true);
      setTimeout(() => {
        navigate('/main-chat-interface');
      }, 1500);
    } catch (error) {
      setErrors({ submit: 'Registration failed. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const passwordStrength = getPasswordStrength(formData?.password);
  const strengthInfo = getPasswordStrengthText(passwordStrength);

  if (showSuccess) {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="CheckCircle" size={32} className="text-success" />
        </div>
        <h2 className="text-xl font-semibold text-foreground mb-2">Account Created Successfully!</h2>
        <p className="text-muted-foreground">Redirecting you to your financial assistant...</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-semibold text-foreground mb-2">Create Your Account</h1>
        <p className="text-muted-foreground">Start your journey to better financial health</p>
      </div>
      {/* Email Input */}
      <Input
        label="Email Address"
        type="email"
        placeholder="Enter your email"
        value={formData?.email}
        onChange={(e) => handleInputChange('email', e?.target?.value)}
        error={errors?.email}
        required
      />
      {/* Password Input */}
      <div>
        <Input
          label="Password"
          type="password"
          placeholder="Create a strong password"
          value={formData?.password}
          onChange={(e) => handleInputChange('password', e?.target?.value)}
          error={errors?.password}
          required
        />
        {formData?.password && (
          <div className="mt-2 flex items-center space-x-2">
            <div className="flex-1 bg-muted rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all ${
                  passwordStrength <= 1 ? 'bg-destructive w-1/5' :
                  passwordStrength === 2 ? 'bg-warning w-2/5' :
                  passwordStrength === 3 ? 'bg-accent w-3/5': 'bg-success w-full'
                }`}
              />
            </div>
            <span className={`text-xs font-medium ${strengthInfo?.color}`}>
              {strengthInfo?.text}
            </span>
          </div>
        )}
      </div>
      {/* Confirm Password Input */}
      <Input
        label="Confirm Password"
        type="password"
        placeholder="Confirm your password"
        value={formData?.confirmPassword}
        onChange={(e) => handleInputChange('confirmPassword', e?.target?.value)}
        error={errors?.confirmPassword}
        required
      />
      {/* Optional Profile Enhancement */}
      <div className="border-t border-border pt-6">
        <h3 className="text-lg font-medium text-foreground mb-4">Personalize Your Experience</h3>
        <p className="text-sm text-muted-foreground mb-6">Help us provide better financial guidance tailored to you</p>

        {/* Experience Level */}
        <Select
          label="Financial Experience Level"
          placeholder="Select your experience level"
          options={experienceLevels}
          value={formData?.experienceLevel}
          onChange={(value) => handleInputChange('experienceLevel', value)}
          className="mb-6"
        />

        {/* Financial Goals */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-3">
            Primary Financial Goals
          </label>
          <p className="text-xs text-muted-foreground mb-4">Select all that apply to you</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {financialGoalOptions?.map((goal) => (
              <div key={goal?.id} className="border border-border rounded-lg p-3 hover:bg-muted/50 transition-smooth">
                <Checkbox
                  label={goal?.label}
                  description={goal?.description}
                  checked={formData?.financialGoals?.includes(goal?.id)}
                  onChange={() => handleGoalToggle(goal?.id)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Terms Agreement */}
      <div className="border-t border-border pt-6">
        <Checkbox
          label={
            <span className="text-sm">
              I agree to the{' '}
              <button type="button" className="text-primary hover:underline font-medium">
                Terms of Service
              </button>
              {' '}and{' '}
              <button type="button" className="text-primary hover:underline font-medium">
                Privacy Policy
              </button>
            </span>
          }
          checked={formData?.agreeToTerms}
          onChange={(e) => handleInputChange('agreeToTerms', e?.target?.checked)}
          error={errors?.agreeToTerms}
          required
        />
      </div>
      {/* Submit Button */}
      <Button
        type="submit"
        variant="default"
        size="lg"
        fullWidth
        loading={isLoading}
        disabled={isLoading}
      >
        {isLoading ? 'Creating your account...' : 'Create Account'}
      </Button>
      {errors?.submit && (
        <div className="text-center text-sm text-destructive">
          {errors?.submit}
        </div>
      )}
    </form>
  );
};

export default RegistrationForm;