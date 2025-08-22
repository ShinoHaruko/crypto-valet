import { useState } from 'react';
import { useAuth } from '@getmocha/users-service/react';
import { useNavigate } from 'react-router';
import Sidebar from '@/react-app/components/Sidebar';
import { Coins, TrendingUp, Clock, Shield, Zap } from 'lucide-react';

export default function Stake() {
  const { user, isPending } = useAuth();
  const navigate = useNavigate();
  const [selectedStake, setSelectedStake] = useState<string | null>(null);
  const [stakeAmount, setStakeAmount] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isPending && !user) {
    navigate('/');
    return null;
  }

  const stakingOptions = [
    {
      id: 'eth2',
      name: 'Ethereum 2.0',
      symbol: 'ETH',
      apy: 5.2,
      minStake: 0.01,
      lockPeriod: '3-6 months',
      risk: 'Low',
      description: 'Stake ETH and help secure the Ethereum network',
      currentStaked: 2.5,
      rewards: 0.0325
    },
    {
      id: 'ada',
      name: 'Cardano',
      symbol: 'ADA',
      apy: 4.8,
      minStake: 10,
      lockPeriod: 'Flexible',
      risk: 'Low',
      description: 'Delegate ADA to stake pools and earn rewards',
      currentStaked: 500,
      rewards: 24.5
    },
    {
      id: 'sol',
      name: 'Solana',
      symbol: 'SOL',
      apy: 7.1,
      minStake: 0.1,
      lockPeriod: '2-3 epochs',
      risk: 'Medium',
      description: 'Stake SOL and participate in network validation',
      currentStaked: 5.2,
      rewards: 0.369
    },
    {
      id: 'dot',
      name: 'Polkadot',
      symbol: 'DOT',
      apy: 12.5,
      minStake: 1,
      lockPeriod: '28 days',
      risk: 'Medium',
      description: 'Nominate validators and earn DOT rewards',
      currentStaked: 25,
      rewards: 3.125
    }
  ];

  const handleStake = async () => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setLoading(false);
    alert('Staking order placed successfully!');
    setStakeAmount('');
    setSelectedStake(null);
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Low': return 'text-green-400 bg-green-400/10';
      case 'Medium': return 'text-yellow-400 bg-yellow-400/10';
      case 'High': return 'text-red-400 bg-red-400/10';
      default: return 'text-gray-400 bg-gray-400/10';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex">
      <Sidebar />
      
      <main className="flex-1 lg:ml-0 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Crypto Staking</h1>
            <p className="text-gray-400">Earn passive income by staking your cryptocurrency</p>
          </div>

          {/* Total Staking Overview */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-purple-500/20">
                  <Coins className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-white">Total Staked</h2>
                  <p className="text-gray-400 text-sm">Your staking positions</p>
                </div>
              </div>
              <div className="text-3xl font-bold text-white">
                $12,847.50
              </div>
            </div>

            <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-green-400" />
                <span className="text-gray-300 text-sm">Total Rewards</span>
              </div>
              <div className="text-2xl font-bold text-white">$127.32</div>
              <div className="text-sm text-green-400 mt-1">+$12.45 this week</div>
            </div>

            <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-5 h-5 text-blue-400" />
                <span className="text-gray-300 text-sm">Avg APY</span>
              </div>
              <div className="text-2xl font-bold text-white">6.8%</div>
              <div className="text-sm text-gray-400 mt-1">Across all positions</div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Staking Options */}
            <div className="lg:col-span-2">
              <div className="bg-slate-800/30 rounded-2xl border border-slate-700/50 p-6">
                <h2 className="text-2xl font-bold text-white mb-6">Staking Options</h2>
                
                <div className="space-y-4">
                  {stakingOptions.map((option) => (
                    <div 
                      key={option.id}
                      className={`p-6 rounded-xl border transition-all cursor-pointer ${
                        selectedStake === option.id
                          ? 'border-purple-500/50 bg-purple-500/10'
                          : 'border-slate-700/50 bg-slate-700/20 hover:border-slate-600/50'
                      }`}
                      onClick={() => setSelectedStake(option.id)}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-orange-400 to-yellow-400 flex items-center justify-center">
                            <span className="text-white text-lg font-bold">{option.symbol.charAt(0)}</span>
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-white">{option.name}</h3>
                            <p className="text-gray-400">{option.description}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-green-400">{option.apy}%</div>
                          <div className="text-sm text-gray-400">APY</div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div>
                          <div className="text-sm text-gray-400">Min Stake</div>
                          <div className="text-white font-medium">{option.minStake} {option.symbol}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-400">Lock Period</div>
                          <div className="text-white font-medium">{option.lockPeriod}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-400">Risk Level</div>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskColor(option.risk)}`}>
                            {option.risk}
                          </span>
                        </div>
                        <div>
                          <div className="text-sm text-gray-400">Currently Staked</div>
                          <div className="text-white font-medium">{option.currentStaked} {option.symbol}</div>
                        </div>
                      </div>

                      {option.currentStaked > 0 && (
                        <div className="bg-slate-800/50 rounded-lg p-3 mb-4">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-400">Pending Rewards</span>
                            <span className="text-green-400 font-medium">+{option.rewards} {option.symbol}</span>
                          </div>
                        </div>
                      )}

                      {selectedStake === option.id && (
                        <div className="mt-4 p-4 bg-slate-800/50 rounded-lg">
                          <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                              Amount to Stake
                            </label>
                            <input
                              type="number"
                              value={stakeAmount}
                              onChange={(e) => setStakeAmount(e.target.value)}
                              placeholder={`Min ${option.minStake} ${option.symbol}`}
                              className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-gray-400 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors"
                            />
                          </div>
                          
                          <button
                            onClick={handleStake}
                            disabled={!stakeAmount || parseFloat(stakeAmount) < option.minStake || loading}
                            className="w-full py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {loading ? (
                              <span className="flex items-center justify-center gap-2">
                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                Staking...
                              </span>
                            ) : (
                              <span className="flex items-center justify-center gap-2">
                                <Zap className="w-5 h-5" />
                                Stake {option.symbol}
                              </span>
                            )}
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Staking Info */}
            <div className="space-y-6">
              <div className="bg-slate-800/30 rounded-2xl border border-slate-700/50 p-6">
                <h3 className="text-xl font-bold text-white mb-4">How Staking Works</h3>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-blue-500/20 mt-1">
                      <Shield className="w-4 h-4 text-blue-400" />
                    </div>
                    <div>
                      <h4 className="text-white font-medium">Secure Networks</h4>
                      <p className="text-gray-400 text-sm">Help secure blockchain networks by staking your tokens</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-green-500/20 mt-1">
                      <TrendingUp className="w-4 h-4 text-green-400" />
                    </div>
                    <div>
                      <h4 className="text-white font-medium">Earn Rewards</h4>
                      <p className="text-gray-400 text-sm">Receive staking rewards for participating in consensus</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-purple-500/20 mt-1">
                      <Clock className="w-4 h-4 text-purple-400" />
                    </div>
                    <div>
                      <h4 className="text-white font-medium">Lock Period</h4>
                      <p className="text-gray-400 text-sm">Some assets have lock periods during which you cannot unstake</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-800/30 rounded-2xl border border-slate-700/50 p-6">
                <h3 className="text-xl font-bold text-white mb-4">Your Active Stakes</h3>
                
                <div className="space-y-3">
                  {stakingOptions.filter(option => option.currentStaked > 0).map((option) => (
                    <div key={option.id} className="p-3 rounded-lg bg-slate-700/30">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-white font-medium">{option.symbol}</span>
                        <span className="text-green-400 text-sm">{option.apy}% APY</span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-400">Staked: {option.currentStaked} {option.symbol}</span>
                        <span className="text-green-400">+{option.rewards}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
