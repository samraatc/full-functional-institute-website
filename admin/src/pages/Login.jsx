import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { useState } from 'react';
import { useLoginMutation } from '../api/adminApi';
import { setCredentials, selectIsLoggedIn } from '../features/authSlice';

const schema = z.object({
  email:    z.string().email('Enter a valid email'),
  password: z.string().min(1, 'Password is required'),
});

export default function Login() {
  const navigate  = useNavigate();
  const dispatch  = useDispatch();
  const loggedIn  = useSelector(selectIsLoggedIn);
  const [showPw, setShowPw] = useState(false);
  const [login, { isLoading }] = useLoginMutation();

  useEffect(() => { if (loggedIn) navigate('/dashboard', { replace: true }); }, [loggedIn]);

  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (data) => {
    try {
      const res = await login(data).unwrap();
      dispatch(setCredentials(res.data));
      toast.success(`Welcome, ${res.data.user.name}!`);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      toast.error(err?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen bg-neu-bg flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-sm"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-primary-800 flex items-center justify-center
                          mx-auto mb-3 shadow-neu">
            <Lock size={24} className="text-white" />
          </div>
          <h1 className="text-2xl font-extrabold text-primary-800 font-display">DCC Infotech</h1>
          <p className="text-sm text-gray-500 mt-1">Admin Panel</p>
        </div>

        {/* Card */}
        <div className="neu-card p-5 sm:p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
              <input
                type="email"
                autoComplete="email"
                placeholder="admin@dccinfotech.com"
                {...register('email')}
                className="neu-input"
              />
              {errors.email && <p className="text-xs text-danger mt-1">{errors.email.message}</p>}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  autoComplete="current-password"
                  {...register('password')}
                  className="neu-input pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  aria-label={showPw ? 'Hide password' : 'Show password'}
                >
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-danger mt-1">{errors.password.message}</p>}
            </div>

            <motion.button
              whileTap={{ scale: 0.97 }}
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-primary-800 text-white font-bold rounded-neu-btn
                         shadow-neu hover:bg-primary-900 transition-colors duration-200
                         disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading && (
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              )}
              Sign In
            </motion.button>
          </form>
        </div>
        <p className="text-center text-xs text-gray-400 mt-4">
          DCC Infotech Admin · Restricted Access
        </p>
      </motion.div>
    </div>
  );
}
