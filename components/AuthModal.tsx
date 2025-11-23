
import React, { useState } from 'react';
import { useGame } from './GameContext';
import { GraduationCap, Lock, Mail, User, Smartphone, KeyRound, X, ArrowRight, CheckCircle } from 'lucide-react';

export const AuthModal: React.FC = () => {
  const { login, closeAuthModal } = useGame();
  
  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  
  // OTP State
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mobile || mobile.length < 10) {
      alert("Please enter a valid mobile number.");
      return;
    }
    if (!name || !email || !password) {
        alert("Please fill all details first.");
        return;
    }

    setIsLoading(true);
    // Simulate API Call
    setTimeout(() => {
        const otp = Math.floor(1000 + Math.random() * 9000).toString();
        setGeneratedOtp(otp);
        setIsOtpSent(true);
        setIsLoading(false);
        alert(`ASCT AlgoViz: Your Verification OTP is ${otp}`);
    }, 1500);
  };

  const handleVerifyAndLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpInput === generatedOtp) {
        login(email, name, mobile);
    } else {
        alert("Invalid OTP. Please try again.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden border border-slate-200 dark:border-slate-700 relative">
        
        {/* Close Button */}
        <button 
            onClick={closeAuthModal}
            className="absolute top-4 right-4 text-white/80 hover:text-white z-10 p-1 rounded-full hover:bg-white/20 transition-colors"
        >
            <X size={20} />
        </button>

        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-center text-white">
          <GraduationCap size={48} className="mx-auto mb-2 text-yellow-300" />
          <h2 className="text-2xl font-bold">Student Login</h2>
          <p className="text-blue-100 text-sm">
            {isOtpSent ? "Verify your Mobile Number" : "Log in to unlock Reward System"}
          </p>
        </div>
        
        <div className="p-6">
            {!isOtpSent ? (
                <form onSubmit={handleSendOTP} className="space-y-4">
                    <div className="relative">
                        <User className="absolute left-3 top-3 text-slate-400" size={18} />
                        <input 
                            type="text" 
                            placeholder="Full Name" 
                            className="input-field w-full pl-10 bg-slate-50 dark:bg-slate-900" 
                            value={name} onChange={e => setName(e.target.value)}
                            required
                        />
                    </div>
                    <div className="relative">
                        <Mail className="absolute left-3 top-3 text-slate-400" size={18} />
                        <input 
                            type="email" 
                            placeholder="Email Address" 
                            className="input-field w-full pl-10 bg-slate-50 dark:bg-slate-900" 
                            value={email} onChange={e => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="relative">
                        <Lock className="absolute left-3 top-3 text-slate-400" size={18} />
                        <input 
                            type="password" 
                            placeholder="Password" 
                            className="input-field w-full pl-10 bg-slate-50 dark:bg-slate-900" 
                            value={password} onChange={e => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <div className="relative">
                        <Smartphone className="absolute left-3 top-3 text-slate-400" size={18} />
                        <input 
                            type="tel" 
                            placeholder="Mobile Number" 
                            className="input-field w-full pl-10 bg-slate-50 dark:bg-slate-900" 
                            value={mobile} onChange={e => setMobile(e.target.value)}
                            required
                        />
                    </div>
                    
                    <button type="submit" disabled={isLoading} className="w-full btn-primary py-2.5 mt-2 flex justify-center items-center gap-2">
                        {isLoading ? "Sending OTP..." : (
                            <>Get OTP <ArrowRight size={16} /></>
                        )}
                    </button>
                </form>
            ) : (
                <form onSubmit={handleVerifyAndLogin} className="space-y-4">
                    <div className="text-center mb-4">
                        <div className="bg-green-100 dark:bg-green-900/30 text-green-600 p-3 rounded-lg inline-flex mb-2">
                            <Smartphone size={32} />
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                            Enter the OTP sent to <span className="font-bold text-slate-800 dark:text-slate-200">{mobile}</span>
                        </p>
                    </div>

                    <div className="relative">
                        <KeyRound className="absolute left-3 top-3 text-slate-400" size={18} />
                        <input 
                            type="text" 
                            placeholder="Enter OTP" 
                            className="input-field w-full pl-10 bg-slate-50 dark:bg-slate-900 text-center font-mono tracking-widest text-lg" 
                            value={otpInput} onChange={e => setOtpInput(e.target.value)}
                            maxLength={4}
                            required
                        />
                    </div>

                    <button type="submit" className="w-full btn-primary bg-green-600 hover:bg-green-700 py-2.5 flex justify-center items-center gap-2">
                        Verify & Login <CheckCircle size={16} />
                    </button>
                    <button 
                        type="button" 
                        onClick={() => setIsOtpSent(false)}
                        className="w-full text-sm text-slate-500 hover:text-primary"
                    >
                        Change Details
                    </button>
                </form>
            )}
        </div>
        <div className="bg-slate-50 dark:bg-slate-900 p-3 text-center text-[10px] text-slate-500">
           All Saints College of Technology • Data Structures
        </div>
      </div>
    </div>
  );
};