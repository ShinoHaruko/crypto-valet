import { useAuth } from '@getmocha/users-service/react';
import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Shield, Wallet, TrendingUp, Lock } from 'lucide-react';

export default function Home() {
  const { user, isPending, redirectToLogin } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isPending && user) {
      navigate('/dashboard');
    }
  }, [user, isPending, navigate]);

  if (isPending) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="animate-pulse">
          <div className="w-12 h-12 border-4 border-purple-400 border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-500/20 to-blue-500/20 backdrop-blur-sm border border-purple-500/20">
                <Wallet className="w-16 h-16 text-purple-400" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
              Crypto<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Vault</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              Your secure gateway to the crypto universe. Manage, trade, and grow your digital assets with military-grade security.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button 
                onClick={redirectToLogin}
                className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-purple-500/25 transform hover:scale-105"
              >
                <span className="flex items-center gap-2">
                  Login with Google
                  <Shield className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                </span>
              </button>
              
              <div className="text-gray-400 text-sm">
                Secure • Fast • Reliable
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="group p-8 rounded-2xl bg-gradient-to-br from-slate-800/50 to-purple-900/20 backdrop-blur-sm border border-slate-700/50 hover:border-purple-500/50 transition-all duration-300">
            <div className="p-3 rounded-xl bg-purple-500/20 w-fit mb-4 group-hover:bg-purple-500/30 transition-colors">
              <Lock className="w-8 h-8 text-purple-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Bank-Grade Security</h3>
            <p className="text-gray-400 leading-relaxed">
              12-character unique security keys and encrypted storage keep your assets safe from any threat.
            </p>
          </div>

          <div className="group p-8 rounded-2xl bg-gradient-to-br from-slate-800/50 to-blue-900/20 backdrop-blur-sm border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300">
            <div className="p-3 rounded-xl bg-blue-500/20 w-fit mb-4 group-hover:bg-blue-500/30 transition-colors">
              <TrendingUp className="w-8 h-8 text-blue-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Real-Time Analytics</h3>
            <p className="text-gray-400 leading-relaxed">
              Track your portfolio performance with live market data and comprehensive analytics.
            </p>
          </div>

          <div className="group p-8 rounded-2xl bg-gradient-to-br from-slate-800/50 to-green-900/20 backdrop-blur-sm border border-slate-700/50 hover:border-green-500/50 transition-all duration-300">
            <div className="p-3 rounded-xl bg-green-500/20 w-fit mb-4 group-hover:bg-green-500/30 transition-colors">
              <Wallet className="w-8 h-8 text-green-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Multi-Asset Support</h3>
            <p className="text-gray-400 leading-relaxed">
              Manage cryptocurrencies, NFTs, and more all in one secure, intuitive platform.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
