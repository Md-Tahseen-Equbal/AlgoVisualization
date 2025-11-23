import React, { useState } from 'react';
import { Send, Mail, User, MessageSquare } from 'lucide-react';

export const Footer: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    
    // Simulate network delay
    setTimeout(() => {
        // Construct mailto link as fallback since we don't have a real backend in this environment
        const subject = encodeURIComponent(`Feedback from ${formData.name}`);
        const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
        window.location.href = `mailto:mdtahseen278@gmail.com?subject=${subject}&body=${body}`;
        
        setStatus('sent');
        setTimeout(() => setStatus('idle'), 3000);
        setFormData({ name: '', email: '', message: '' });
    }, 1000);
  };

  return (
    <footer className="bg-slate-900 text-slate-300 py-10 mt-auto border-t border-slate-800">
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8">
        
        {/* Contact Info */}
        <div className="flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-white mb-4">Get In Touch</h3>
            <p className="mb-4 text-slate-400">
            Have Suggestions? Share below — Your message will reach directly to my email.
            </p>
            <div className="flex items-center gap-2 text-primary">
                <Mail size={18} />
                <span>mdtahseen278@gmail.com</span>
            </div>
        </div>

        {/* Feedback Form */}
        <div className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700">
            <h4 className="text-lg font-semibold text-white mb-4">Send Feedback</h4>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                    <User className="absolute left-3 top-3 text-slate-500" size={18} />
                    <input 
                        type="text" 
                        placeholder="Your Name" 
                        required
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2 pl-10 pr-4 focus:ring-2 focus:ring-primary focus:outline-none"
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                </div>
                <div className="relative">
                    <Mail className="absolute left-3 top-3 text-slate-500" size={18} />
                    <input 
                        type="email" 
                        placeholder="Your Email" 
                        required
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2 pl-10 pr-4 focus:ring-2 focus:ring-primary focus:outline-none"
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                    />
                </div>
                <div className="relative">
                    <MessageSquare className="absolute left-3 top-3 text-slate-500" size={18} />
                    <textarea 
                        placeholder="Your Message..." 
                        required
                        rows={3}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2 pl-10 pr-4 focus:ring-2 focus:ring-primary focus:outline-none resize-none"
                        value={formData.message}
                        onChange={e => setFormData({...formData, message: e.target.value})}
                    />
                </div>
                <button 
                    type="submit" 
                    disabled={status === 'sending'}
                    className="w-full bg-primary hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                    {status === 'sending' ? 'Sending...' : (status === 'sent' ? 'Sent!' : 'Submit Feedback')}
                    <Send size={18} />
                </button>
            </form>
        </div>
      </div>
      <div className="text-center mt-10 pt-6 border-t border-slate-800 text-sm text-slate-500">
        &copy; {new Date().getFullYear()} All Saints College of Technology. All rights reserved.
      </div>
    </footer>
  );
};