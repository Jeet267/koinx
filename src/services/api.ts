export interface CapitalGains {
  stcg: { profits: number; losses: number };
  ltcg: { profits: number; losses: number };
}

export interface Holding {
  id: string;
  coinName: string;
  coinSymbol: string;
  logo: string;
  totalHoldings: number;
  averageBuyPrice: number;
  currentPrice: number;
  stcg: { gain: number; balance: number };
  ltcg: { gain: number; balance: number };
}

export const fetchCapitalGains = (): Promise<CapitalGains> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        stcg: { profits: 4049.48, losses: 32127.03 },
        ltcg: { profits: 0, losses: 0 }
      });
    }, 1200);
  });
};

export const fetchHoldings = (): Promise<Holding[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: '1',
          coinName: 'Wrapped Bitcoin',
          coinSymbol: 'WBTC',
          logo: 'https://cryptologos.cc/logos/wrapped-bitcoin-wbtc-logo.png',
          totalHoldings: 2218.81,
          averageBuyPrice: 92980.19,
          currentPrice: 104390,
          stcg: { gain: 25310000, balance: 2218.81 },
          ltcg: { gain: 0, balance: 0 }
        },
        {
          id: '2',
          coinName: 'Bitcoin',
          coinSymbol: 'BTC',
          logo: 'https://cryptologos.cc/logos/bitcoin-btc-logo.png',
          totalHoldings: 1184.12,
          averageBuyPrice: 93072.64,
          currentPrice: 104250,
          stcg: { gain: 13240000, balance: 1184.12 },
          ltcg: { gain: 0, balance: 0 }
        },
        {
          id: '3',
          coinName: 'Ethereum',
          coinSymbol: 'ETH',
          logo: 'https://cryptologos.cc/logos/ethereum-eth-logo.png',
          totalHoldings: 20028.05,
          averageBuyPrice: 3367.78,
          currentPrice: 2531.06,
          stcg: { gain: -16760000, balance: 20028.05 },
          ltcg: { gain: 0, balance: 0 }
        },
        {
          id: '4',
          coinName: 'Polygon',
          coinSymbol: 'MATIC',
          logo: 'https://cryptologos.cc/logos/polygon-matic-logo.png',
          totalHoldings: 150000,
          averageBuyPrice: 0.85,
          currentPrice: 1.10,
          stcg: { gain: 37500, balance: 150000 },
          ltcg: { gain: 0, balance: 0 }
        },
        {
          id: '5',
          coinName: 'Solana',
          coinSymbol: 'SOL',
          logo: 'https://cryptologos.cc/logos/solana-sol-logo.png',
          totalHoldings: 500,
          averageBuyPrice: 120,
          currentPrice: 95,
          stcg: { gain: -12500, balance: 500 },
          ltcg: { gain: 0, balance: 0 }
        },
        {
          id: '6',
          coinName: 'Chainlink',
          coinSymbol: 'LINK',
          logo: 'https://cryptologos.cc/logos/chainlink-link-logo.png',
          totalHoldings: 2000,
          averageBuyPrice: 15,
          currentPrice: 18,
          stcg: { gain: 6000, balance: 2000 },
          ltcg: { gain: 0, balance: 0 }
        },
        {
          id: '7',
          coinName: 'Polkadot',
          coinSymbol: 'DOT',
          logo: 'https://cryptologos.cc/logos/polkadot-new-dot-logo.png',
          totalHoldings: 3500,
          averageBuyPrice: 8,
          currentPrice: 6.5,
          stcg: { gain: -5250, balance: 3500 },
          ltcg: { gain: 0, balance: 0 }
        },
        {
          id: '8',
          coinName: 'Cardano',
          coinSymbol: 'ADA',
          logo: 'https://cryptologos.cc/logos/cardano-ada-logo.png',
          totalHoldings: 50000,
          averageBuyPrice: 0.50,
          currentPrice: 0.65,
          stcg: { gain: 7500, balance: 50000 },
          ltcg: { gain: 0, balance: 0 }
        },
        {
          id: '9',
          coinName: 'Avalanche',
          coinSymbol: 'AVAX',
          logo: 'https://cryptologos.cc/logos/avalanche-avax-logo.png',
          totalHoldings: 400,
          averageBuyPrice: 35,
          currentPrice: 42,
          stcg: { gain: 2800, balance: 400 },
          ltcg: { gain: 0, balance: 0 }
        },
        {
          id: '10',
          coinName: 'Dogecoin',
          coinSymbol: 'DOGE',
          logo: 'https://cryptologos.cc/logos/dogecoin-doge-logo.png',
          totalHoldings: 100000,
          averageBuyPrice: 0.15,
          currentPrice: 0.12,
          stcg: { gain: -3000, balance: 100000 },
          ltcg: { gain: 0, balance: 0 }
        },
        {
          id: '11',
          coinName: 'Uniswap',
          coinSymbol: 'UNI',
          logo: 'https://cryptologos.cc/logos/uniswap-uni-logo.png',
          totalHoldings: 1500,
          averageBuyPrice: 6,
          currentPrice: 7.5,
          stcg: { gain: 2250, balance: 1500 },
          ltcg: { gain: 0, balance: 0 }
        },
        {
          id: '12',
          coinName: 'Cosmos',
          coinSymbol: 'ATOM',
          logo: 'https://cryptologos.cc/logos/cosmos-atom-logo.png',
          totalHoldings: 800,
          averageBuyPrice: 10,
          currentPrice: 11,
          stcg: { gain: 800, balance: 800 },
          ltcg: { gain: 0, balance: 0 }
        },
        {
          id: '13',
          coinName: 'Litecoin',
          coinSymbol: 'LTC',
          logo: 'https://cryptologos.cc/logos/litecoin-ltc-logo.png',
          totalHoldings: 250,
          averageBuyPrice: 90,
          currentPrice: 85,
          stcg: { gain: -1250, balance: 250 },
          ltcg: { gain: 0, balance: 0 }
        },
        {
          id: '14',
          coinName: 'Stellar',
          coinSymbol: 'XLM',
          logo: 'https://cryptologos.cc/logos/stellar-xlm-logo.png',
          totalHoldings: 45000,
          averageBuyPrice: 0.12,
          currentPrice: 0.14,
          stcg: { gain: 900, balance: 45000 },
          ltcg: { gain: 0, balance: 0 }
        },
        {
          id: '15',
          coinName: 'Gone',
          coinSymbol: 'GONE',
          logo: '',
          totalHoldings: 500000,
          averageBuyPrice: 0.05,
          currentPrice: 0.01,
          stcg: { gain: -20000, balance: 500000 },
          ltcg: { gain: 0, balance: 0 }
        }
      ]);
    }, 1500);
  });
};
