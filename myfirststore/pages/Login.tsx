
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Lock, User, ShieldCheck, ArrowRight, Key, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Logo from '../components/Logo';

const Login: React.FC = () => {
  const { login, loginWithGoogle, verifyMFA, user } = useAuth();
  const [showMFA, setShowMFA] = useState(false);
  const [mfaCode, setMfaCode] = useState('');
  const [error, setError] = useState('');
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const from = (location.state as any)?.from?.pathname || "/";

  const handleInitialLogin = (role: 'user' | 'developer') => {
    login(role);
    if (role === 'developer') {
      setShowMFA(true);
    } else {
      navigate(from, { replace: true });
    }
  };

  const handleGoogleLogin = async () => {
    setIsGoogleLoading(true);
    try {
      await loginWithGoogle();
      navigate(from, { replace: true });
    } catch (err) {
      setError('Google authentication failed. Please try again.');
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const handleMFAVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (verifyMFA(mfaCode)) {
      navigate('/admin', { replace: true });
    } else {
      setError('Invalid security code. Please try again.');
    }
  };

  if (showMFA) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4">
        <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-3xl shadow-2xl">
          <div className="text-center">
            <div className="mx-auto h-16 w-16 bg-accent/10 flex items-center justify-center rounded-full text-accent mb-6">
              <ShieldCheck size={32} />
            </div>
            <h2 className="text-2xl font-black text-slate-900">2-Step Verification</h2>
            <p className="text-sm text-slate-400 mt-2">Enter the 6-digit code from your authenticator app to secure your session.</p>
          </div>

          <form onSubmit={handleMFAVerify} className="space-y-6">
            <div>
              <div className="relative">
                <Key className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                <input 
                  type="text" 
                  maxLength={6}
                  placeholder="000000"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-center text-2xl font-mono font-bold tracking-[0.5em] focus:ring-2 focus:ring-accent outline-none"
                  value={mfaCode}
                  onChange={(e) => setMfaCode(e.target.value)}
                  autoFocus
                />
              </div>
              {error && <p className="text-red-500 text-xs mt-2 font-bold text-center">{error}</p>}
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition shadow-lg"
            >
              Verify & Continue <ArrowRight className="ml-2" size={18} />
            </button>
            <p className="text-center text-[10px] text-slate-400 uppercase font-bold tracking-widest">Code for demo: 123456</p>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-3xl shadow-2xl border border-slate-100">
        <div className="text-center">
          <Logo className="h-12 w-auto mx-auto mb-6" />
          <h2 className="text-2xl font-black text-slate-900">Secure Access Gateway</h2>
          <p className="text-sm text-slate-400 mt-2 font-medium">Zero-Trust Authentication Protocol Active.</p>
        </div>
        
        <div className="space-y-4 pt-4">
            {/* Google Login Button */}
            <button
              onClick={handleGoogleLogin}
              disabled={isGoogleLoading}
              className="w-full flex items-center justify-center py-4 px-4 bg-white border border-slate-200 text-slate-700 rounded-2xl font-bold hover:bg-slate-50 transition shadow-sm relative disabled:opacity-70"
            >
              {isGoogleLoading ? (
                <Loader2 className="animate-spin text-accent" size={20} />
              ) : (
                <>
                  <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  Sign in with Google
                </>
              )}
            </button>

            <div className="relative py-2">
              <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-slate-100"></span></div>
              <div className="relative flex justify-center text-[10px] uppercase"><span className="bg-white px-4 text-slate-300 font-black tracking-widest">or</span></div>
            </div>

            <button
              onClick={() => handleInitialLogin('user')}
              className="w-full flex items-center justify-center py-4 px-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition shadow-lg shadow-slate-200"
            >
              <User className="mr-2" size={20} /> Login as Guest
            </button>
            
            <div className="relative">
              <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-slate-100"></span></div>
              <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-slate-400 font-bold">Admin Protocol</span></div>
            </div>

            <div 
              onDoubleClick={() => handleInitialLogin('developer')}
              className="group p-6 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center cursor-pointer hover:border-accent hover:bg-indigo-50 transition"
              title="Double click for Administrative Access"
            >
              <Lock size={24} className="text-slate-300 group-hover:text-accent mb-2" />
              <span className="text-[10px] font-black text-slate-400 group-hover:text-accent uppercase tracking-widest">Initialize Admin Login</span>
            </div>
        </div>
        {error && <p className="text-rose-500 text-xs font-bold text-center mt-4">{error}</p>}
      </div>
    </div>
  );
};

export default Login;
