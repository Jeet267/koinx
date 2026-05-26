import { useState, useEffect, useMemo } from 'react';
import { fetchCapitalGains, fetchHoldings } from '../services/api';
import type { CapitalGains, Holding } from '../services/api';

export type SortConfig = { key: 'stcg' | 'ltcg' | null, direction: 'asc' | 'desc' };

export const useTaxHarvesting = () => {
  const [capitalGains, setCapitalGains] = useState<CapitalGains | null>(null);
  const [holdings, setHoldings] = useState<Holding[]>([]);
  const [selectedHoldings, setSelectedHoldings] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [sortConfig, setSortConfig] = useState<SortConfig>({ key: null, direction: 'desc' });

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [gainsData, holdingsData] = await Promise.all([
          fetchCapitalGains(),
          fetchHoldings()
        ]);
        setCapitalGains(gainsData);
        setHoldings(holdingsData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const preHarvestingStats = useMemo(() => {
    if (!capitalGains) return null;
    
    const netStcg = capitalGains.stcg.profits - capitalGains.stcg.losses;
    const netLtcg = capitalGains.ltcg.profits - capitalGains.ltcg.losses;
    
    return {
      profits: capitalGains.stcg.profits + capitalGains.ltcg.profits,
      losses: capitalGains.stcg.losses + capitalGains.ltcg.losses,
      stcg: {
        profits: capitalGains.stcg.profits,
        losses: capitalGains.stcg.losses,
        net: netStcg
      },
      ltcg: {
        profits: capitalGains.ltcg.profits,
        losses: capitalGains.ltcg.losses,
        net: netLtcg
      },
      netCapitalGains: netStcg + netLtcg,
      realisedGains: netStcg + netLtcg
    };
  }, [capitalGains]);

  const postHarvestingStats = useMemo(() => {
    if (!preHarvestingStats || !capitalGains) return null;

    let updatedStcgProfits = capitalGains.stcg.profits;
    let updatedStcgLosses = capitalGains.stcg.losses;
    let updatedLtcgProfits = capitalGains.ltcg.profits;
    let updatedLtcgLosses = capitalGains.ltcg.losses;

    selectedHoldings.forEach(id => {
      const holding = holdings.find(h => h.id === id);
      if (!holding) return;

      if (holding.stcg.gain > 0) {
        updatedStcgProfits += holding.stcg.gain;
      } else if (holding.stcg.gain < 0) {
        // Gain is negative, add absolute value to losses
        updatedStcgLosses += Math.abs(holding.stcg.gain);
      }

      if (holding.ltcg.gain > 0) {
        updatedLtcgProfits += holding.ltcg.gain;
      } else if (holding.ltcg.gain < 0) {
        updatedLtcgLosses += Math.abs(holding.ltcg.gain);
      }
    });

    const netStcg = updatedStcgProfits - updatedStcgLosses;
    const netLtcg = updatedLtcgProfits - updatedLtcgLosses;
    const netCapitalGains = netStcg + netLtcg;

    return {
      profits: updatedStcgProfits + updatedLtcgProfits,
      losses: updatedStcgLosses + updatedLtcgLosses,
      stcg: {
        profits: updatedStcgProfits,
        losses: updatedStcgLosses,
        net: netStcg
      },
      ltcg: {
        profits: updatedLtcgProfits,
        losses: updatedLtcgLosses,
        net: netLtcg
      },
      netCapitalGains: netCapitalGains,
      realisedGains: netCapitalGains
    };
  }, [preHarvestingStats, capitalGains, selectedHoldings, holdings]);

  const savings = useMemo(() => {
    if (!preHarvestingStats || !postHarvestingStats) return 0;
    // Savings only if pre > post
    const diff = preHarvestingStats.realisedGains - postHarvestingStats.realisedGains;
    return diff > 0 ? diff : 0;
  }, [preHarvestingStats, postHarvestingStats]);

  const toggleSelection = (id: string) => {
    setSelectedHoldings(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const selectAll = () => {
    setSelectedHoldings(new Set(holdings.map(h => h.id)));
  };

  const deselectAll = () => {
    setSelectedHoldings(new Set());
  };

  const sortedHoldings = useMemo(() => {
    let sortableItems = [...holdings];
    if (sortConfig.key !== null) {
      sortableItems.sort((a, b) => {
        const aValue = a[sortConfig.key!].gain;
        const bValue = b[sortConfig.key!].gain;
        if (aValue < bValue) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [holdings, sortConfig]);

  const requestSort = (key: 'stcg' | 'ltcg') => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  return {
    loading,
    holdings: sortedHoldings,
    selectedHoldings,
    preHarvestingStats,
    postHarvestingStats,
    savings,
    sortConfig,
    requestSort,
    toggleSelection,
    selectAll,
    deselectAll
  };
};
