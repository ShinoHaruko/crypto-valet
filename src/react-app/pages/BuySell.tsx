import { useState } from 'react';
import { useAuth } from '@getmocha/users-service/react';
import { useNavigate } from 'react-router';
import Sidebar from '@/react-app/components/Sidebar';
import { TrendingUp, TrendingDown, DollarSign, Bitcoin } from 'lucide-react';

export default function BuySell() {
  const { user, isPending } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'buy' | 'sell'>('buy');
  const [selectedCrypto, setSelectedCrypto] = useState('BTC');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isPending && !user) {
    navigate('/');
    return null;
  }

  const cryptos = [
    { symbol: 'BTC', name: 'Bitcoin', price: 43250.50, change: '+2.5%', positive: true },
    { symbol: 'ETH', name: 'Ethereum', price: 2580.75, change: '+1.8%', positive: true },
    { symbol: 'ADA', name: 'Cardano', price: 0.485, change: '-0.5%', positive: false },
    { symbol: 'SOL', name: 'Solana', price: 98.32, change: '+4.2%', positive: true },
    { symbol: 'DOT', name: 'Polkadot', price: 7.24, change: '-1.2%', positive: false },
  ];

  const handleTransaction = async () => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setLoading(false);
    setAmount('');
    alert(`${activeTab === 'buy' ? 'Purchase' : 'Sale'} order placed successfully!`);
  };

  const selectedCryptoData = cryptos.find(c => c.symbol === selectedCrypto);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex">
      <Sidebar />
      
      <main className="flex-1 lg:ml-0 p-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Buy & Sell Crypto</h1>
            <p className="text-gray-400">Trade cryptocurrencies with ease</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Trading Panel */}
            <div className="lg:col-span-2">
              <div className="bg-slate-800/30 rounded-2xl border border-slate-700/50 p-6">
                {/* Tabs */}
                <div className="flex gap-2 mb-6">
                  <button
                    onClick={() => setActiveTab('buy')}
                    className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                      activeTab === 'buy'
                        ? 'bg-green-600/20 text-green-400 border border-green-500/30'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    <TrendingUp className="w-5 h-5 inline mr-2" />
                    Buy
                  </button>
                  <button
                    onClick={() => setActiveTab('sell')}
                    className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                      activeTab === 'sell'
                        ? 'bg-red-600/20 text-red-400 border border-red-500/30'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    <TrendingDown className="w-5 h-5 inline mr-2" />
                    Sell
                  </button>
                </div>

                {/* Crypto Selection */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Select Cryptocurrency
                  </label>
                  <select
                    value={selectedCrypto}
                    onChange={(e) => setSelectedCrypto(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors"
                  >
                    {cryptos.map(crypto => (
                      <option key={crypto.symbol} value={crypto.symbol}>
                        {crypto.name} ({crypto.symbol}) - ${crypto.price.toLocaleString()}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Amount Input */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Amount (USD)
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.00"
                      className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-gray-400 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors"
                    />
                  </div>
                  {amount && selectedCryptoData && (
                    <p className="text-sm text-gray-400 mt-2">
                      ≈ {(parseFloat(amount) / selectedCryptoData.price).toFixed(6)} {selectedCrypto}
                    </p>
                  )}
                </div>

                {/* Transaction Button */}
                <button
                  onClick={handleTransaction}
                  disabled={!amount || loading}
                  className={`w-full py-4 rounded-xl font-semibold transition-all ${
                    activeTab === 'buy'
                      ? 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800'
                      : 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800'
                  } text-white disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Processing...
                    </span>
                  ) : (
                    `${activeTab === 'buy' ? 'Buy' : 'Sell'} ${selectedCrypto}`
                  )}
                </button>
              </div>
            </div>

            {/* Market Overview */}
            <div className="bg-slate-800/30 rounded-2xl border border-slate-700/50 p-6">
              <h3 className="text-xl font-bold text-white mb-4">Market Overview</h3>
              
              <div className="space-y-4">
                {cryptos.map((crypto) => (
                  <div key={crypto.symbol} className="flex items-center justify-between p-3 rounded-lg bg-slate-700/30 hover:bg-slate-700/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-orange-400 to-yellow-400 flex items-center justify-center">
                        <Bitcoin className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="text-white font-medium">{crypto.symbol}</div>
                        <div className="text-gray-400 text-sm">{crypto.name}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-white font-medium">${crypto.price.toLocaleString()}</div>
                      <div className={`text-sm ${crypto.positive ? 'text-green-400' : 'text-red-400'}`}>
                        {crypto.change}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
