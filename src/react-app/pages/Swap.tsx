import { useState } from 'react';
import { useAuth } from '@getmocha/users-service/react';
import { useNavigate } from 'react-router';
import Sidebar from '@/react-app/components/Sidebar';
import { ArrowLeftRight, ArrowUpDown, Zap } from 'lucide-react';

export default function Swap() {
  const { user, isPending } = useAuth();
  const navigate = useNavigate();
  const [fromCrypto, setFromCrypto] = useState('BTC');
  const [toCrypto, setToCrypto] = useState('ETH');
  const [fromAmount, setFromAmount] = useState('');
  const [toAmount, setToAmount] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isPending && !user) {
    navigate('/');
    return null;
  }

  const cryptos = [
    { symbol: 'BTC', name: 'Bitcoin', rate: 1, balance: 0.5847 },
    { symbol: 'ETH', name: 'Ethereum', rate: 16.75, balance: 2.3456 },
    { symbol: 'ADA', name: 'Cardano', rate: 89150, balance: 1000 },
    { symbol: 'SOL', name: 'Solana', rate: 439.8, balance: 15.2 },
    { symbol: 'DOT', name: 'Polkadot', rate: 5971, balance: 50.8 },
  ];

  const fromCryptoData = cryptos.find(c => c.symbol === fromCrypto);
  const toCryptoData = cryptos.find(c => c.symbol === toCrypto);

  const handleAmountChange = (value: string, isFrom: boolean) => {
    if (isFrom) {
      setFromAmount(value);
      if (value && fromCryptoData && toCryptoData) {
        const convertedAmount = (parseFloat(value) * fromCryptoData.rate) / toCryptoData.rate;
        setToAmount(convertedAmount.toFixed(6));
      } else {
        setToAmount('');
      }
    } else {
      setToAmount(value);
      if (value && fromCryptoData && toCryptoData) {
        const convertedAmount = (parseFloat(value) * toCryptoData.rate) / fromCryptoData.rate;
        setFromAmount(convertedAmount.toFixed(6));
      } else {
        setFromAmount('');
      }
    }
  };

  const swapCurrencies = () => {
    setFromCrypto(toCrypto);
    setToCrypto(fromCrypto);
    setFromAmount(toAmount);
    setToAmount(fromAmount);
  };

  const handleSwap = async () => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setLoading(false);
    alert('Swap completed successfully!');
    setFromAmount('');
    setToAmount('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex">
      <Sidebar />
      
      <main className="flex-1 lg:ml-0 p-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Crypto Swap</h1>
            <p className="text-gray-400">Exchange one cryptocurrency for another instantly</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Swap Panel */}
            <div className="lg:col-span-2">
              <div className="bg-slate-800/30 rounded-2xl border border-slate-700/50 p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-purple-500/20">
                    <ArrowLeftRight className="w-6 h-6 text-purple-400" />
                  </div>
                  <h2 className="text-2xl font-bold text-white">Swap Cryptocurrencies</h2>
                </div>

                {/* From Currency */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-300 mb-2">From</label>
                  <div className="bg-slate-700/30 rounded-xl p-4">
                    <div className="flex justify-between items-center mb-3">
                      <select
                        value={fromCrypto}
                        onChange={(e) => setFromCrypto(e.target.value)}
                        className="bg-slate-600/50 border border-slate-500 rounded-lg px-3 py-2 text-white font-medium"
                      >
                        {cryptos.map(crypto => (
                          <option key={crypto.symbol} value={crypto.symbol}>
                            {crypto.symbol}
                          </option>
                        ))}
                      </select>
                      <div className="text-right">
                        <div className="text-sm text-gray-400">Balance</div>
                        <div className="text-white font-medium">{fromCryptoData?.balance.toFixed(6)}</div>
                      </div>
                    </div>
                    <input
                      type="number"
                      value={fromAmount}
                      onChange={(e) => handleAmountChange(e.target.value, true)}
                      placeholder="0.000000"
                      className="w-full bg-transparent text-2xl text-white placeholder-gray-500 border-none outline-none"
                    />
                    <div className="text-right mt-1">
                      <button
                        onClick={() => handleAmountChange(fromCryptoData?.balance.toString() || '0', true)}
                        className="text-sm text-purple-400 hover:text-purple-300"
                      >
                        Max
                      </button>
                    </div>
                  </div>
                </div>

                {/* Swap Button */}
                <div className="flex justify-center my-4">
                  <button
                    onClick={swapCurrencies}
                    className="p-3 rounded-full bg-slate-700/50 hover:bg-slate-600/50 border border-slate-600 text-gray-300 hover:text-white transition-all"
                  >
                    <ArrowUpDown className="w-6 h-6" />
                  </button>
                </div>

                {/* To Currency */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-300 mb-2">To</label>
                  <div className="bg-slate-700/30 rounded-xl p-4">
                    <div className="flex justify-between items-center mb-3">
                      <select
                        value={toCrypto}
                        onChange={(e) => setToCrypto(e.target.value)}
                        className="bg-slate-600/50 border border-slate-500 rounded-lg px-3 py-2 text-white font-medium"
                      >
                        {cryptos.map(crypto => (
                          <option key={crypto.symbol} value={crypto.symbol}>
                            {crypto.symbol}
                          </option>
                        ))}
                      </select>
                      <div className="text-right">
                        <div className="text-sm text-gray-400">Balance</div>
                        <div className="text-white font-medium">{toCryptoData?.balance.toFixed(6)}</div>
                      </div>
                    </div>
                    <input
                      type="number"
                      value={toAmount}
                      onChange={(e) => handleAmountChange(e.target.value, false)}
                      placeholder="0.000000"
                      className="w-full bg-transparent text-2xl text-white placeholder-gray-500 border-none outline-none"
                    />
                  </div>
                </div>

                {/* Exchange Rate */}
                {fromAmount && toAmount && (
                  <div className="bg-slate-700/20 rounded-lg p-3 mb-6">
                    <div className="text-sm text-gray-400 mb-1">Exchange Rate</div>
                    <div className="text-white">
                      1 {fromCrypto} = {(toCryptoData!.rate / fromCryptoData!.rate).toFixed(6)} {toCrypto}
                    </div>
                  </div>
                )}

                {/* Swap Button */}
                <button
                  onClick={handleSwap}
                  disabled={!fromAmount || !toAmount || loading}
                  className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Processing Swap...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <Zap className="w-5 h-5" />
                      Swap {fromCrypto} for {toCrypto}
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Balances */}
            <div className="bg-slate-800/30 rounded-2xl border border-slate-700/50 p-6">
              <h3 className="text-xl font-bold text-white mb-4">Your Balances</h3>
              
              <div className="space-y-3">
                {cryptos.map((crypto) => (
                  <div key={crypto.symbol} className="flex items-center justify-between p-3 rounded-lg bg-slate-700/30">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-400 to-yellow-400 flex items-center justify-center">
                        <span className="text-white text-sm font-bold">{crypto.symbol.charAt(0)}</span>
                      </div>
                      <div>
                        <div className="text-white font-medium">{crypto.symbol}</div>
                        <div className="text-gray-400 text-sm">{crypto.name}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-white font-medium">{crypto.balance.toFixed(6)}</div>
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
