import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '@getmocha/users-service/react';
import { User, MapPin, Calendar, Users, Key, CheckCircle } from 'lucide-react';

export default function ProfileSetup() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    country: '',
    age: '',
    gender: ''
  });
  const [loading, setLoading] = useState(false);
  const [securityKey, setSecurityKey] = useState('');
  const [walletAddress, setWalletAddress] = useState('');
  const [walletPassword, setWalletPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/profile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          age: parseInt(formData.age)
        }),
      });

      if (response.ok) {
        const profile = await response.json();
        setSecurityKey(profile.security_key);
        setWalletAddress(profile.wallet_address);
        setWalletPassword(profile.wallet_password);
        setStep(2);
      }
    } catch (error) {
      console.error('Profile creation failed:', error);
    }
    setLoading(false);
  };

  const handleComplete = () => {
    navigate('/dashboard');
  };

  if (!user) {
    navigate('/');
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Complete Your Profile</h1>
          <p className="text-gray-400">Set up your secure crypto wallet</p>
        </div>

        {step === 1 && (
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-purple-500/20">
                <User className="w-6 h-6 text-purple-400" />
              </div>
              <h2 className="text-2xl font-bold text-white">Personal Information</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-gray-400 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors"
                  placeholder="Enter your full name"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Country</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      required
                      value={formData.country}
                      onChange={(e) => setFormData({...formData, country: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-gray-400 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors"
                      placeholder="Your country"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Age</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                    <input
                      type="number"
                      required
                      min="18"
                      value={formData.age}
                      onChange={(e) => setFormData({...formData, age: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-gray-400 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors"
                      placeholder="18"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Gender</label>
                <div className="relative">
                  <Users className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <select
                    required
                    value={formData.gender}
                    onChange={(e) => setFormData({...formData, gender: e.target.value})}
                    className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors"
                  >
                    <option value="">Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                    <option value="Prefer not to say">Prefer not to say</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Creating Profile...' : 'Create Profile'}
              </button>
            </form>
          </div>
        )}

        {step === 2 && (
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8">
            <div className="text-center mb-8">
              <div className="flex justify-center mb-4">
                <div className="p-4 rounded-full bg-green-500/20">
                  <CheckCircle className="w-12 h-12 text-green-400" />
                </div>
              </div>
              <h2 className="text-3xl font-bold text-white mb-2">Profile Created Successfully!</h2>
              <p className="text-gray-400">Here are your secure wallet credentials</p>
            </div>

            <div className="space-y-6">
              <div className="p-6 bg-slate-700/30 rounded-xl border border-slate-600/50">
                <div className="flex items-center gap-3 mb-3">
                  <Key className="w-6 h-6 text-yellow-400" />
                  <h3 className="text-xl font-bold text-white">Security Key</h3>
                </div>
                <div className="bg-slate-900/50 rounded-lg p-4 font-mono text-lg text-yellow-400 text-center tracking-wider border border-yellow-400/20">
                  {securityKey}
                </div>
                <p className="text-sm text-gray-400 mt-2">
                  ⚠️ Save this key securely. You'll need it to access your wallet.
                </p>
              </div>

              <div className="p-6 bg-slate-700/30 rounded-xl border border-slate-600/50">
                <div className="flex items-center gap-3 mb-3">
                  <User className="w-6 h-6 text-blue-400" />
                  <h3 className="text-xl font-bold text-white">Wallet Address</h3>
                </div>
                <div className="bg-slate-900/50 rounded-lg p-4 font-mono text-sm text-blue-400 break-all border border-blue-400/20">
                  {walletAddress}
                </div>
              </div>

              <div className="p-6 bg-slate-700/30 rounded-xl border border-slate-600/50">
                <div className="flex items-center gap-3 mb-3">
                  <Key className="w-6 h-6 text-purple-400" />
                  <h3 className="text-xl font-bold text-white">Wallet Password</h3>
                </div>
                <div className="bg-slate-900/50 rounded-lg p-4 font-mono text-lg text-purple-400 text-center tracking-wider border border-purple-400/20">
                  {walletPassword}
                </div>
                <p className="text-sm text-gray-400 mt-2">
                  ⚠️ Keep this password secure. You'll need it to access your wallet.
                </p>
              </div>
            </div>

            <button
              onClick={handleComplete}
              className="w-full mt-8 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white font-semibold rounded-xl hover:from-green-700 hover:to-blue-700 transition-all duration-300"
            >
              Continue to Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
