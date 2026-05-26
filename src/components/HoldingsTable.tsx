import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { Holding } from '../services/api';
import { formatCurrency } from '../utils/format';
import type { SortConfig } from '../hooks/useTaxHarvesting';
import './HoldingsTable.css';

interface HoldingsTableProps {
  holdings: Holding[];
  selectedHoldings: Set<string>;
  toggleSelection: (id: string) => void;
  selectAll: () => void;
  deselectAll: () => void;
  loading: boolean;
  sortConfig: SortConfig;
  requestSort: (key: 'stcg' | 'ltcg') => void;
}

export const HoldingsTable: React.FC<HoldingsTableProps> = ({
  holdings,
  selectedHoldings,
  toggleSelection,
  selectAll,
  deselectAll,
  loading,
  sortConfig,
  requestSort
}) => {
  const [viewAll, setViewAll] = useState(false);
  
  if (loading) {
    return (
      <div className="holdings-container" style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
        <div className="spinner"></div>
      </div>
    );
  }

  const isAllSelected = holdings.length > 0 && selectedHoldings.size === holdings.length;
  const isIndeterminate = selectedHoldings.size > 0 && selectedHoldings.size < holdings.length;
  
  const handleSelectAll = () => {
    if (isAllSelected) {
      deselectAll();
    } else {
      selectAll();
    }
  };

  const displayedHoldings = viewAll ? holdings : holdings.slice(0, 4);

  const getGainClass = (gain: number) => {
    if (gain > 0) return 'positive';
    if (gain < 0) return 'negative';
    return '';
  };

  const formatGain = (gain: number) => {
    const formatted = formatCurrency(gain);
    return gain > 0 ? `+${formatted}` : formatted;
  };

  return (
    <div className="holdings-container animate-fade-in">
      <h2 className="holdings-title">Holdings</h2>
      
      <table className="holdings-table">
        <thead>
          <tr>
            <th className="checkbox-cell">
              <input 
                type="checkbox" 
                className="custom-checkbox"
                checked={isAllSelected}
                ref={(input) => {
                  if (input) input.indeterminate = isIndeterminate;
                }}
                onChange={handleSelectAll}
              />
            </th>
            <th>Asset</th>
            <th>
              <div className="stack-cell">
                <span>Holdings</span>
                <span className="sub-value" style={{textTransform: 'none'}}>Avg Buy Price</span>
              </div>
            </th>
            <th title="The current market price of the asset">
              <span style={{ borderBottom: '1px dotted var(--text-gray)', cursor: 'help' }}>Current Price</span>
            </th>
            <th onClick={() => requestSort('stcg')} style={{ cursor: 'pointer' }}>
              Short-Term {sortConfig.key === 'stcg' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
            </th>
            <th onClick={() => requestSort('ltcg')} style={{ cursor: 'pointer' }}>
              Long-Term {sortConfig.key === 'ltcg' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
            </th>
            <th>Amount to Sell</th>
          </tr>
        </thead>
        <tbody>
          {displayedHoldings.map(holding => {
            const isSelected = selectedHoldings.has(holding.id);
            
            return (
              <tr key={holding.id}>
                <td className="checkbox-cell">
                  <input 
                    type="checkbox" 
                    className="custom-checkbox"
                    checked={isSelected}
                    onChange={() => toggleSelection(holding.id)}
                  />
                </td>
                <td>
                  <div className="asset-cell">
                    <div className="coin-logo">
                      {holding.logo ? (
                        <img 
                          src={holding.logo} 
                          alt={holding.coinSymbol} 
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                            (e.target as HTMLImageElement).parentElement!.innerText = holding.coinSymbol.slice(0, 2);
                          }}
                        />
                      ) : (
                        <span>{holding.coinSymbol.slice(0, 2)}</span>
                      )}
                    </div>
                    <div className="coin-info">
                      <span className="coin-name">{holding.coinName}</span>
                      <span className="coin-symbol">{holding.coinSymbol}</span>
                    </div>
                  </div>
                </td>
                <td>
                  <div className="stack-cell">
                    <span className="main-value">{holding.totalHoldings.toLocaleString()} {holding.coinSymbol}</span>
                    <span className="sub-value">${holding.averageBuyPrice.toLocaleString()}/{holding.coinSymbol}</span>
                  </div>
                </td>
                <td>
                  <span className="main-value">${holding.currentPrice.toLocaleString()}</span>
                </td>
                <td>
                  <div className="stack-cell">
                    <span className={`main-value ${getGainClass(holding.stcg.gain)}`}>
                      {formatGain(holding.stcg.gain)}
                    </span>
                    <span className="sub-value">{holding.stcg.balance.toLocaleString()} {holding.coinSymbol}</span>
                  </div>
                </td>
                <td>
                  <div className="stack-cell">
                    <span className={`main-value ${getGainClass(holding.ltcg.gain)}`}>
                      {holding.ltcg.gain === 0 ? '$0.00' : formatGain(holding.ltcg.gain)}
                    </span>
                    <span className="sub-value">{holding.ltcg.balance.toLocaleString()} {holding.coinSymbol}</span>
                  </div>
                </td>
                <td>
                  <span className="main-value">
                    {isSelected ? holding.totalHoldings.toLocaleString() : '-'}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {holdings.length > 4 && (
        <div className="view-all-container" style={{ justifyContent: 'flex-start' }}>
          <button className="view-all-btn" onClick={() => setViewAll(!viewAll)}>
            {viewAll ? (
              <>View Less <ChevronUp size={16} /></>
            ) : (
              <>View All <ChevronDown size={16} /></>
            )}
          </button>
        </div>
      )}
    </div>
  );
};
