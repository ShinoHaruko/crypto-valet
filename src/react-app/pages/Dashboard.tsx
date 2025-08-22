import { useAuth } from '@getmocha/users-service/react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import Sidebar from '@/react-app/components/Sidebar';
import PortfolioTable from '@/react-app/components/PortfolioTable';
import { Wallet, TrendingUp, DollarSign, Loader2 } from 'lucide-react';

interface UserProfile {
  id: number;
  name: string;
  wallet_address: string;
  wallet_password: string;
}

interface PortfolioData {
  totalBalance: number;
  cryptos: any[];
  nfts: any[];
  cryptoTotal: number;
  nftTotal: number;
}

export default function Dashboard() {
  const { user, isPending } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [portfolio, setPortfolio] = useState<PortfolioData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isPending && !user) {
      navigate('/');
      return;
    }

    if (user) {
      fetchData();
    }
  }, [user, isPending, navigate]);

  const fetchData = async () => {
    try {
      // Fetch profile
      const profileResponse = await fetch('/api/profile');
      if (profileResponse.ok) {
        const profileData = await profileResponse.json();
        if (!profileData || !profileData.name) {
          navigate('/profile-setup');
          return;
        }
        setProfile(profileData);
      }

      // Fetch portfolio
      const portfolioResponse = await fetch('/api/portfolio');
      if (portfolioResponse.ok) {
        const portfolioData = await portfolioResponse.json();
        setPortfolio(portfolioData);
      }
    } catch (error) {
      console.error('Failed to fetch data:', error);
    }
    setLoading(false);
  };

  if (isPending || loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="flex items-center gap-3">
          <Loader2 className="w-8 h-8 text-purple-400 animate-spin" />
          <span className="text-white text-lg">Loading dashboard...</span>
        </div>
      </div>
    );
  }

  if (!profile) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex">
      <Sidebar />
      
      <main className="flex-1 lg:ml-0 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold text-white mb-1">Welcome back, {profile.name}!</h1>
                <p className="text-gray-400">Here's your portfolio overview</p>
              </div>
              <div className="hidden md:block">
                <div className="text-right space-y-3">
                  <div>
                    <div className="text-sm text-gray-400">Wallet Address</div>
                    <div className="text-white font-mono text-sm bg-slate-800/50 px-3 py-1 rounded-lg border border-slate-700/50">
                      {profile.wallet_address.substring(0, 10)}...{profile.wallet_address.substring(profile.wallet_address.length - 6)}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">Wallet Password</div>
                    <div className="text-white font-mono text-sm bg-slate-800/50 px-3 py-1 rounded-lg border border-slate-700/50">
                      {profile.wallet_password ? profile.wallet_password.substring(0, 4) + '••••••••••••' : '••••••••••••••••'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Balance Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="md:col-span-2 bg-gradient-to-r from-purple-600/20 to-blue-600/20 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-purple-500/20">
                  <Wallet className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-white">Total Portfolio Value</h2>
                  <p className="text-gray-400 text-sm">Combined assets balance</p>
                </div>
              </div>
              <div className="text-4xl md:text-5xl font-bold text-white">
                ${portfolio?.totalBalance.toFixed(2) || '0.00'}
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-5 h-5 text-orange-400" />
                  <span className="text-gray-300 text-sm">Crypto Assets</span>
                </div>
                <div className="text-2xl font-bold text-white">
                  ${portfolio?.cryptoTotal.toFixed(2) || '0.00'}
                </div>
              </div>

              <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <DollarSign className="w-5 h-5 text-purple-400" />
                  <span className="text-gray-300 text-sm">NFT Assets</span>
                </div>
                <div className="text-2xl font-bold text-white">
                  ${portfolio?.nftTotal.toFixed(2) || '0.00'}
                </div>
              </div>
            </div>
          </div>

          {/* Portfolio Tables */}
          <div className="space-y-6">
            <PortfolioTable
              title="Crypto"
              items={portfolio?.cryptos || []}
              total={portfolio?.cryptoTotal || 0}
              type="crypto"
            />
            
            <PortfolioTable
              title="NFTs"
              items={portfolio?.nfts || []}
              total={portfolio?.nftTotal || 0}
              type="nft"
            />
          </div>
        </div>
      </main>
    </div>
  );
}
