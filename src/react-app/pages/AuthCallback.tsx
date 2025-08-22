import { useAuth } from '@getmocha/users-service/react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { CheckCircle, XCircle, Loader2 } from 'lucide-react';

export default function AuthCallback() {
  const { exchangeCodeForSessionToken } = useAuth();
  const navigate = useNavigate();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const handleAuth = async () => {
      try {
        await exchangeCodeForSessionToken();
        setStatus('success');
        
        // Check if user has completed profile setup
        const response = await fetch('/api/profile');
        if (response.ok) {
          const profile = await response.json();
          if (profile && profile.name) {
            setTimeout(() => navigate('/dashboard'), 1500);
          } else {
            setTimeout(() => navigate('/profile-setup'), 1500);
          }
        } else {
          setTimeout(() => navigate('/profile-setup'), 1500);
        }
      } catch (err) {
        setStatus('error');
        setError('Authentication failed. Please try again.');
        setTimeout(() => navigate('/'), 3000);
      }
    };

    handleAuth();
  }, [exchangeCodeForSessionToken, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8 text-center">
          {status === 'loading' && (
            <>
              <div className="flex justify-center mb-6">
                <div className="p-4 rounded-full bg-purple-500/20">
                  <Loader2 className="w-8 h-8 text-purple-400 animate-spin" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-white mb-3">Authenticating...</h2>
              <p className="text-gray-400">Please wait while we verify your identity.</p>
            </>
          )}
          
          {status === 'success' && (
            <>
              <div className="flex justify-center mb-6">
                <div className="p-4 rounded-full bg-green-500/20">
                  <CheckCircle className="w-8 h-8 text-green-400" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-white mb-3">Success!</h2>
              <p className="text-gray-400">Authentication successful. Redirecting...</p>
            </>
          )}
          
          {status === 'error' && (
            <>
              <div className="flex justify-center mb-6">
                <div className="p-4 rounded-full bg-red-500/20">
                  <XCircle className="w-8 h-8 text-red-400" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-white mb-3">Authentication Failed</h2>
              <p className="text-gray-400">{error}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
