import React from 'react';
import { Check } from 'lucide-react';
import { formatStandardCurrency } from '../utils/format';
import './Cards.css';

interface PostHarvestingCardProps {
  stats: {
    stcg: { profits: number; losses: number; net: number };
    ltcg: { profits: number; losses: number; net: number };
    realisedGains: number;
  } | null;
  savings: number;
}

export const PostHarvestingCard: React.FC<PostHarvestingCardProps> = ({ stats, savings }) => {
  if (!stats) return <div className="card-container post-harvesting"><div className="spinner" style={{ borderColor: 'rgba(255,255,255,0.3)', borderLeftColor: '#fff' }}></div></div>;

  return (
    <div className="card-container post-harvesting animate-fade-in">
      <h2 className="card-title">After Harvesting</h2>
      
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
        <span className="realised-label">Effective Capital Gains:</span>
        <span className="realised-value">{formatStandardCurrency(stats.realisedGains)}</span>
      </div>

      {savings !== 0 && (
        <div className={`savings-banner animate-fade-in ${savings < 0 ? 'increased' : ''}`}>
          <Check size={16} className="savings-icon" />
          <span>
            {savings > 0 
              ? `You're going to save ${formatStandardCurrency(savings)} in taxes` 
              : `Your tax burden increased by ${formatStandardCurrency(Math.abs(savings))}`}
          </span>
        </div>
      )}
    </div>
  );
};
