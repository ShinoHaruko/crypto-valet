interface PortfolioItem {
  id: number;
  name: string;
  symbol?: string;
  units: number;
  current_value_usd: number;
}

interface PortfolioTableProps {
  title: string;
  items: PortfolioItem[];
  total: number;
  type: 'crypto' | 'nft';
}

export default function PortfolioTable({ title, items, total, type }: PortfolioTableProps) {
  return (
    <div className="bg-slate-800/30 rounded-2xl border border-slate-700/50 p-6">
      <h3 className="text-xl font-bold text-white mb-4">{title}</h3>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-700/50">
              <th className="text-left py-3 px-2 text-gray-300 font-medium">Name</th>
              <th className="text-right py-3 px-2 text-gray-300 font-medium">Units</th>
              <th className="text-right py-3 px-2 text-gray-300 font-medium">Current Market Value ($)</th>
            </tr>
          </thead>
          <tbody>
            {items.length > 0 ? (
              items.map((item) => (
                <tr key={item.id} className="border-b border-slate-700/30 hover:bg-slate-700/20 transition-colors">
                  <td className="py-4 px-2">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full ${
                        type === 'crypto' 
                          ? 'bg-gradient-to-r from-orange-400 to-yellow-400' 
                          : 'bg-gradient-to-r from-purple-400 to-pink-400'
                      } flex items-center justify-center`}>
                        <span className="text-white text-sm font-bold">
                          {(item.symbol || item.name).charAt(0)}
                        </span>
                      </div>
                      <div>
                        <div className="text-white font-medium">{item.name}</div>
                        {item.symbol && (
                          <div className="text-gray-400 text-sm">{item.symbol}</div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-2 text-right text-white">
                    {type === 'crypto' ? item.units.toFixed(6) : item.units}
                  </td>
                  <td className="py-4 px-2 text-right text-white">
                    ${item.current_value_usd.toFixed(2)}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} className="py-8 text-center text-gray-400">
                  No {type === 'crypto' ? 'cryptocurrencies' : 'NFTs'} found
                </td>
              </tr>
            )}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-slate-600">
              <td className="py-4 px-2 text-white font-bold">Total</td>
              <td className="py-4 px-2 text-right text-white">
                {items.reduce((sum, item) => sum + item.units, 0).toFixed(type === 'crypto' ? 6 : 0)}
              </td>
              <td className="py-4 px-2 text-right text-white font-bold">
                ${total.toFixed(2)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
