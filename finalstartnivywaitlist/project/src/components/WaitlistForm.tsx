import React, { useState } from 'react';
import { ArrowRight, CheckCircle, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

const WaitlistForm: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus('loading');
    setMessage('');

    try {
      // Insert email into waitlist
      const { data, error } = await supabase
        .from('waitlist_emails')
        .insert([{ email, status: 'pending' }])
        .select()
        .single();

      if (error) {
        if (error.code === '23505') { // Unique constraint violation
          setStatus('error');
          setMessage('This email is already on our waitlist!');
        } else {
          throw error;
        }
        return;
      }

      // Send welcome email
      try {
        const { data: functionData, error: functionError } = await supabase.functions
          .invoke('send-welcome-email', {
            body: { email }
          });

        if (functionError) {
          console.warn('Email sending failed:', functionError);
          // Don't fail the whole process if email fails
        }
      } catch (emailError) {
        console.warn('Email service error:', emailError);
        // Continue with success even if email fails
      }

      setStatus('success');
      setMessage('Welcome to Nivy! Check your email for confirmation.');
      setEmail('');

      // Reset status after 5 seconds
      setTimeout(() => {
        setStatus('idle');
        setMessage('');
      }, 5000);

    } catch (error) {
      console.error('Waitlist signup error:', error);
      setStatus('error');
      setMessage('Something went wrong. Please try again.');
      
      setTimeout(() => {
        setStatus('idle');
        setMessage('');
      }, 3000);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Apple-style waitlist form */}
      <form onSubmit={handleSubmit} className="relative">
        <div className="flex items-center bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 overflow-hidden hover:bg-white/15 transition-all duration-300 shadow-2xl">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="flex-1 px-6 py-4 bg-transparent text-white placeholder-white/70 outline-none text-sm font-medium"
            required
            disabled={status === 'loading'}
          />
          <button
            type="submit"
            disabled={status === 'loading' || !email}
            className="flex items-center gap-2 px-6 py-4 bg-white text-black font-semibold text-sm rounded-r-2xl hover:bg-gray-100 transition-all duration-200 disabled:opacity-50 group"
          >
            {status === 'loading' ? (
              <div className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin" />
            ) : status === 'success' ? (
              <CheckCircle className="w-4 h-4 text-green-600" />
            ) : (
              <>
                Join Waitlist
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </>
            )}
          </button>
        </div>
      </form>
      
      {/* Status message */}
      {message && (
        <div className={`flex items-center gap-2 mt-4 p-3 rounded-xl ${
          status === 'success' 
            ? 'bg-green-500/20 text-green-300 border border-green-500/30' 
            : 'bg-red-500/20 text-red-300 border border-red-500/30'
        }`}>
          {status === 'success' ? (
            <CheckCircle className="w-4 h-4" />
          ) : (
            <AlertCircle className="w-4 h-4" />
          )}
          <span className="text-sm font-medium">{message}</span>
        </div>
      )}
      
      {/* Privacy text */}
      <p className="text-center text-white/60 text-sm mt-4 leading-relaxed">
        By joining, you'll be the first to experience the future of personalized commerce. 
        <br />
        We respect your privacy and will never spam you.
      </p>
    </div>
  );
};

export default WaitlistForm;