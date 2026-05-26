
import { Header } from './components/Header';
import { PreHarvestingCard } from './components/PreHarvestingCard';
import { PostHarvestingCard } from './components/PostHarvestingCard';
import { HoldingsTable } from './components/HoldingsTable';
import { useTaxHarvesting } from './hooks/useTaxHarvesting';
import './App.css';

function App() {
  const {
    loading,
    holdings,
    selectedHoldings,
    preHarvestingStats,
    postHarvestingStats,
    savings,
    sortConfig,
    requestSort,
    toggleSelection,
    selectAll,
    deselectAll
  } = useTaxHarvesting();

  return (
    <div className="container">
      <Header />
      
      <div className="cards-wrapper">
        <PreHarvestingCard stats={preHarvestingStats} />
        <PostHarvestingCard stats={postHarvestingStats} savings={savings} />
      </div>

      <HoldingsTable 
        holdings={holdings}
        selectedHoldings={selectedHoldings}
        toggleSelection={toggleSelection}
        selectAll={selectAll}
        deselectAll={deselectAll}
        loading={loading}
        sortConfig={sortConfig}
        requestSort={requestSort}
      />
    </div>
  );
}

export default App;
