import React from 'react';
import { formatStandardCurrency } from '../utils/format';
import './Cards.css';

interface PreHarvestingCardProps {
  stats: {
    stcg: { profits: number; losses: number; net: number };
    ltcg: { profits: number; losses: number; net: number };
    realisedGains: number;
  } | null;
}

export const PreHarvestingCard: React.FC<PreHarvestingCardProps> = ({ stats }) => {
  if (!stats) return <div className="card-container pre-harvesting"><div className="spinner"></div></div>;

  return (
    <div className="card-container pre-harvesting animate-fade-in">
      <h2 className="card-title">Pre Harvesting</h2>
      
      <div className="table-grid">
        <div></div>
        <div className="table-header">Short-term</div>
        <div className="table-header">Long-term</div>

        <div className="row-label">Profits</div>
        <div className="value-cell">{formatStandardCurrency(stats.stcg.profits)}</div>
        <div className="value-cell">{formatStandardCurrency(stats.ltcg.profits)}</div>

        <div className="row-label">Losses</div>
        <div className="value-cell">{formatStandardCurrency(stats.stcg.losses)}</div>
        <div className="value-cell">{formatStandardCurrency(stats.ltcg.losses)}</div>

        <div className="row-label">Net Capital Gains</div>
        <div className="value-cell">{formatStandardCurrency(stats.stcg.net)}</div>
        <div className="value-cell">{formatStandardCurrency(stats.ltcg.net)}</div>
      </div>

      <div className="realised-gains-container">
        <span className="realised-label">Realised Capital Gains:</span>
        <span className="realised-value">{formatStandardCurrency(stats.realisedGains)}</span>
      </div>
    </div>
  );
};
