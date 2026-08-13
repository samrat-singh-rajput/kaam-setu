import React, { useState } from 'react';
import { User, Briefcase, ShieldCheck, ArrowRight, Lock, Mail, Phone } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

interface AuthPageProps {
  onSuccess: () => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onSuccess }) => {
  const { login } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [role, setRole] = useState<'USER' | 'WORKER' | 'ADMIN'>('USER');
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('user@kaamsetu.in');
  const [password, setPassword] = useState('password123');
  const [phone, setPhone] = useState('+91 98765 00000');
  const [trade, setTrade] = useState('Electrician');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const endpoint = isRegister ? '/auth/register' : '/auth/login';
      const payload = isRegister 
        ? { name, email, password, phone, role, trade }
        : { email, password };

      const res = await api.post(endpoint, payload);

      if (res.data.success) {
        login(res.data.token, res.data.user, res.data.workerProfile);
        onSuccess();
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Authentication failed. Please check credentials.');
    }
    setLoading(false);
  };

  const setPresetCredentials = (presetRole: 'USER' | 'WORKER' | 'ADMIN') => {
    setRole(presetRole);
    if (presetRole === 'USER') {
      setEmail('user@kaamsetu.in');
      setPassword('password123');
    } else if (presetRole === 'WORKER') {
      setEmail('ramesh@kaamsetu.in');
      setPassword('password123');
    } else if (presetRole === 'ADMIN') {
      setEmail('admin@kaamsetu.in');
      setPassword('admin123');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-xl border border-slate-200">
        
        {/* Logo Header */}
        <div className="text-center mb-6">
          <div className="flex justify-center items-baseline font-black text-3xl mb-1">
            <span className="text-blue-900">Kaam</span>
            <span className="text-orange-500">Setu</span>
          </div>
          <p className="text-xs text-slate-500 font-semibold tracking-wider">HAR KAAM KA SAHI INSAAN</p>
        </div>

        {/* Role Selector Tabs */}
        <div className="grid grid-cols-3 gap-2 bg-slate-100 p-1.5 rounded-2xl mb-6 text-xs font-bold">
          <button 
            type="button"
            onClick={() => setPresetCredentials('USER')}
            className={`py-2 rounded-xl transition-colors flex items-center justify-center gap-1 ${
              role === 'USER' ? 'bg-blue-900 text-white shadow' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <User size={14} /> Customer
          </button>

          <button 
            type="button"
            onClick={() => setPresetCredentials('WORKER')}
            className={`py-2 rounded-xl transition-colors flex items-center justify-center gap-1 ${
              role === 'WORKER' ? 'bg-orange-500 text-white shadow' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Briefcase size={14} /> Worker
          </button>

          <button 
            type="button"
            onClick={() => setPresetCredentials('ADMIN')}
            className={`py-2 rounded-xl transition-colors flex items-center justify-center gap-1 ${
              role === 'ADMIN' ? 'bg-slate-900 text-white shadow' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ShieldCheck size={14} /> Admin
          </button>
        </div>

        {error && (
          <div className="bg-red-50 text-red-700 text-xs p-3 rounded-xl mb-4 border border-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">FULL NAME</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Anuj Singh"
                required
                className="w-full p-3 border border-slate-300 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">EMAIL ADDRESS</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full p-3 border border-slate-300 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">PASSWORD</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full p-3 border border-slate-300 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="btn btn-accent btn-lg w-full font-extrabold flex items-center justify-center gap-2 mt-2"
          >
            <span>{loading ? 'Authenticating...' : (isRegister ? 'Create Account' : `Login as ${role}`)}</span>
            <ArrowRight size={18} />
          </button>
        </form>

        <div className="mt-6 text-center text-xs text-slate-500">
          {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button 
            onClick={() => setIsRegister(!isRegister)}
            className="text-blue-900 font-bold hover:underline"
          >
            {isRegister ? 'Login' : 'Register'}
          </button>
        </div>

      </div>
    </div>
  );
};
