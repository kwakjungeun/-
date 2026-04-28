import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Lock, ArrowRight, X } from 'lucide-react';

interface AdminLoginProps {
  onSuccess: () => void;
  onCancel: () => void;
}

export default function AdminLogin({ onSuccess, onCancel }: AdminLoginProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === '0415') {
      onSuccess();
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-brand-bg text-brand-ink">
      <button 
        onClick={onCancel}
        className="absolute top-8 right-8 p-2 text-brand-muted hover:text-brand-ink transition-colors"
      >
        <X size={24} />
      </button>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-sm"
      >
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-brand-card flex items-center justify-center rounded-full border border-brand-border mb-8 shadow-2xl">
            <Lock size={24} className="text-brand-accent" />
          </div>
          <h2 className="text-2xl font-display font-medium tracking-tight mb-2 uppercase">System Entry</h2>
          <p className="text-[10px] text-brand-muted mb-8 uppercase tracking-[0.2em] italic">
            Management Key Required
          </p>

          <form onSubmit={handleSubmit} className="w-full space-y-4">
            <div className="relative">
              <input 
                type="password"
                placeholder="PASSWORD"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoFocus
                className={`w-full h-14 px-4 bg-brand-card border ${error ? 'border-red-500' : 'border-brand-border'} focus:border-brand-ink outline-none transition-colors text-center font-mono placeholder:opacity-20`}
              />
              {error && (
                <motion.p 
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute -bottom-6 left-0 w-full text-[10px] font-bold text-red-500 uppercase tracking-widest"
                >
                  Access Denied
                </motion.p>
              )}
            </div>
            
            <button 
              type="submit"
              className="w-full h-14 bg-brand-ink text-brand-bg text-xs font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
            >
              Authenticate <ArrowRight size={14} />
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
