import { useState } from 'react';
import { useAuth } from '@getmocha/users-service/react';
import { useNavigate } from 'react-router';
import Sidebar from '@/react-app/components/Sidebar';
import { Search, TrendingUp, TrendingDown, Star, Eye, BarChart3 } from 'lucide-react';

interface CryptoData {
  id: string;
  name: string;
  symbol: string;
  price: number;
  change24h: number;
  marketCap: number;
  volume24h: number;
  rank: number;
}

export default function Explore() {
  const { user, isPending } = useAuth();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'rank' | 'price' | 'change' | 'volume'>('rank');
  const [watchlist, setWatchlist] = useState<string[]>(['BTC', 'ETH']);

  if (!isPending && !user) {
    navigate('/');
    return null;
  }

  // Mock top 30 crypto data
  const cryptoData: CryptoData[] = [
    { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', price: 43250.50, change24h: 2.5, marketCap: 845000000000, volume24h: 28500000000, rank: 1 },
    { id: 'ethereum', name: 'Ethereum', symbol: 'ETH', price: 2580.75, change24h: 1.8, marketCap: 310000000000, volume24h: 15200000000, rank: 2 },
    { id: 'tether', name: 'Tether', symbol: 'USDT', price: 1.00, change24h: 0.1, marketCap: 91500000000, volume24h: 42800000000, rank: 3 },
    { id: 'bnb', name: 'BNB', symbol: 'BNB', price: 307.45, change24h: -0.8, marketCap: 46200000000, volume24h: 1800000000, rank: 4 },
    { id: 'solana', name: 'Solana', symbol: 'SOL', price: 98.32, change24h: 4.2, marketCap: 42800000000, volume24h: 2100000000, rank: 5 },
    { id: 'xrp', name: 'XRP', symbol: 'XRP', price: 0.625, change24h: -1.2, marketCap: 33400000000, volume24h: 1950000000, rank: 6 },
    { id: 'usdc', name: 'USD Coin', symbol: 'USDC', price: 1.00, change24h: 0.0, marketCap: 25800000000, volume24h: 4200000000, rank: 7 },
    { id: 'cardano', name: 'Cardano', symbol: 'ADA', price: 0.485, change24h: -0.5, marketCap: 17200000000, volume24h: 380000000, rank: 8 },
    { id: 'avalanche', name: 'Avalanche', symbol: 'AVAX', price: 36.75, change24h: 3.1, marketCap: 14500000000, volume24h: 650000000, rank: 9 },
    { id: 'dogecoin', name: 'Dogecoin', symbol: 'DOGE', price: 0.085, change24h: 1.5, marketCap: 12200000000, volume24h: 890000000, rank: 10 },
    { id: 'tron', name: 'TRON', symbol: 'TRX', price: 0.105, change24h: 0.8, marketCap: 9200000000, volume24h: 1100000000, rank: 11 },
    { id: 'polygon', name: 'Polygon', symbol: 'MATIC', price: 0.82, change24h: -2.1, marketCap: 7800000000, volume24h: 420000000, rank: 12 },
    { id: 'polkadot', name: 'Polkadot', symbol: 'DOT', price: 7.24, change24h: -1.2, marketCap: 9400000000, volume24h: 180000000, rank: 13 },
    { id: 'chainlink', name: 'Chainlink', symbol: 'LINK', price: 14.85, change24h: 2.8, marketCap: 8700000000, volume24h: 450000000, rank: 14 },
    { id: 'wrapped-bitcoin', name: 'Wrapped Bitcoin', symbol: 'WBTC', price: 43180.20, change24h: 2.4, marketCap: 6800000000, volume24h: 180000000, rank: 15 },
    { id: 'litecoin', name: 'Litecoin', symbol: 'LTC', price: 72.45, change24h: 1.2, marketCap: 5400000000, volume24h: 420000000, rank: 16 },
    { id: 'uniswap', name: 'Uniswap', symbol: 'UNI', price: 6.85, change24h: -0.9, marketCap: 5100000000, volume24h: 85000000, rank: 17 },
    { id: 'bitcoin-cash', name: 'Bitcoin Cash', symbol: 'BCH', price: 245.80, change24h: 0.5, marketCap: 4800000000, volume24h: 210000000, rank: 18 },
    { id: 'near', name: 'NEAR Protocol', symbol: 'NEAR', price: 2.45, change24h: 3.5, marketCap: 2600000000, volume24h: 95000000, rank: 19 },
    { id: 'stellar', name: 'Stellar', symbol: 'XLM', price: 0.125, change24h: -1.8, marketCap: 3500000000, volume24h: 45000000, rank: 20 },
    // Add more mock data for top 30
    { id: 'algorand', name: 'Algorand', symbol: 'ALGO', price: 0.28, change24h: 1.9, marketCap: 2200000000, volume24h: 32000000, rank: 21 },
    { id: 'cosmos', name: 'Cosmos Hub', symbol: 'ATOM', price: 10.45, change24h: -0.3, marketCap: 4100000000, volume24h: 78000000, rank: 22 },
    { id: 'internet-computer', name: 'Internet Computer', symbol: 'ICP', price: 12.85, change24h: 2.1, marketCap: 5900000000, volume24h: 45000000, rank: 23 },
    { id: 'filecoin', name: 'Filecoin', symbol: 'FIL', price: 5.62, change24h: -1.5, marketCap: 3200000000, volume24h: 85000000, rank: 24 },
    { id: 'hedera', name: 'Hedera', symbol: 'HBAR', price: 0.085, change24h: 0.8, marketCap: 2900000000, volume24h: 28000000, rank: 25 },
    { id: 'vechain', name: 'VeChain', symbol: 'VET', price: 0.032, change24h: 1.2, marketCap: 2300000000, volume24h: 35000000, rank: 26 },
    { id: 'aptos', name: 'Aptos', symbol: 'APT', price: 8.95, change24h: 4.8, marketCap: 3800000000, volume24h: 125000000, rank: 27 },
    { id: 'optimism', name: 'Optimism', symbol: 'OP', price: 2.15, change24h: -2.3, marketCap: 2100000000, volume24h: 68000000, rank: 28 },
    { id: 'arbitrum', name: 'Arbitrum', symbol: 'ARB', price: 1.25, change24h: -0.7, marketCap: 1900000000, volume24h: 95000000, rank: 29 },
    { id: 'immutable', name: 'Immutable', symbol: 'IMX', price: 1.85, change24h: 3.2, marketCap: 2900000000, volume24h: 42000000, rank: 30 }
  ];

  const formatNumber = (num: number) => {
    if (num >= 1e9) return `$${(num / 1e9).toFixed(1)}B`;
    if (num >= 1e6) return `$${(num / 1e6).toFixed(1)}M`;
    if (num >= 1e3) return `$${(num / 1e3).toFixed(1)}K`;
    return `$${num.toFixed(2)}`;
  };

  const formatPrice = (price: number) => {
    if (price >= 1) return `$${price.toLocaleString()}`;
    return `$${price.toFixed(4)}`;
  };

  const toggleWatchlist = (symbol: string) => {
    setWatchlist(prev => 
      prev.includes(symbol) 
        ? prev.filter(s => s !== symbol)
        : [...prev, symbol]
    );
  };

  const filteredData = cryptoData
    .filter(crypto => 
      crypto.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      crypto.symbol.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortBy) {
        case 'price': return b.price - a.price;
        case 'change': return b.change24h - a.change24h;
        case 'volume': return b.volume24h - a.volume24h;
        default: return a.rank - b.rank;
      }
    });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex">
      <Sidebar />
      
      <main className="flex-1 lg:ml-0 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Explore Cryptocurrencies</h1>
            <p className="text-gray-400">Discover top cryptocurrencies and market trends</p>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search cryptocurrencies..."
                className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-gray-400 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors"
              />
            </div>
            
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors"
            >
              <option value="rank">Sort by Rank</option>
              <option value="price">Sort by Price</option>
              <option value="change">Sort by Change</option>
              <option value="volume">Sort by Volume</option>
            </select>
          </div>

          {/* Market Overview Cards */}
          <div className="grid md:grid-cols-4 gap-4 mb-8">
            <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 className="w-5 h-5 text-blue-400" />
                <span className="text-gray-300 text-sm">Total Market Cap</span>
              </div>
              <div className="text-xl font-bold text-white">$1.65T</div>
              <div className="text-sm text-green-400">+2.1% (24h)</div>
            </div>

            <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-green-400" />
                <span className="text-gray-300 text-sm">24h Volume</span>
              </div>
              <div className="text-xl font-bold text-white">$68.5B</div>
              <div className="text-sm text-green-400">+5.8% (24h)</div>
            </div>

            <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingDown className="w-5 h-5 text-orange-400" />
                <span className="text-gray-300 text-sm">BTC Dominance</span>
              </div>
              <div className="text-xl font-bold text-white">51.2%</div>
              <div className="text-sm text-red-400">-0.3% (24h)</div>
            </div>

            <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Eye className="w-5 h-5 text-purple-400" />
                <span className="text-gray-300 text-sm">Watchlist</span>
              </div>
              <div className="text-xl font-bold text-white">{watchlist.length}</div>
              <div className="text-sm text-gray-400">Tracked assets</div>
            </div>
          </div>

          {/* Crypto Table */}
          <div className="bg-slate-800/30 rounded-2xl border border-slate-700/50 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-700/50 bg-slate-700/20">
                    <th className="text-left py-4 px-6 text-gray-300 font-medium">#</th>
                    <th className="text-left py-4 px-6 text-gray-300 font-medium">Name</th>
                    <th className="text-right py-4 px-6 text-gray-300 font-medium">Price</th>
                    <th className="text-right py-4 px-6 text-gray-300 font-medium">24h Change</th>
                    <th className="text-right py-4 px-6 text-gray-300 font-medium">Market Cap</th>
                    <th className="text-right py-4 px-6 text-gray-300 font-medium">Volume (24h)</th>
                    <th className="text-center py-4 px-6 text-gray-300 font-medium">Watch</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredData.map((crypto) => (
                    <tr key={crypto.id} className="border-b border-slate-700/30 hover:bg-slate-700/20 transition-colors">
                      <td className="py-4 px-6 text-gray-400">{crypto.rank}</td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-orange-400 to-yellow-400 flex items-center justify-center">
                            <span className="text-white text-sm font-bold">{crypto.symbol.charAt(0)}</span>
                          </div>
                          <div>
                            <div className="text-white font-medium">{crypto.name}</div>
                            <div className="text-gray-400 text-sm">{crypto.symbol}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-right text-white font-medium">
                        {formatPrice(crypto.price)}
                      </td>
                      <td className="py-4 px-6 text-right">
                        <span className={`font-medium ${
                          crypto.change24h >= 0 ? 'text-green-400' : 'text-red-400'
                        }`}>
                          {crypto.change24h >= 0 ? '+' : ''}{crypto.change24h.toFixed(2)}%
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right text-white">
                        {formatNumber(crypto.marketCap)}
                      </td>
                      <td className="py-4 px-6 text-right text-white">
                        {formatNumber(crypto.volume24h)}
                      </td>
                      <td className="py-4 px-6 text-center">
                        <button
                          onClick={() => toggleWatchlist(crypto.symbol)}
                          className={`p-2 rounded-lg transition-colors ${
                            watchlist.includes(crypto.symbol)
                              ? 'bg-yellow-500/20 text-yellow-400'
                              : 'bg-slate-700/50 text-gray-400 hover:text-yellow-400'
                          }`}
                        >
                          <Star className={`w-5 h-5 ${watchlist.includes(crypto.symbol) ? 'fill-current' : ''}`} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
