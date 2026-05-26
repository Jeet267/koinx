import React, { useState, useRef, useEffect } from 'react';
import { Info, ChevronDown, ChevronUp } from 'lucide-react';
import './Header.css';

export const Header: React.FC = () => {
  const [showHowItWorks, setShowHowItWorks] = useState(false);
  const [isDisclaimerExpanded, setIsDisclaimerExpanded] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
        setShowHowItWorks(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleHowItWorks = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setShowHowItWorks(!showHowItWorks);
  };

  return (
    <div className="header-container flex-col gap-4">
      <div className="flex items-center gap-4">
        <h1 className="header-title">
          Tax Optimisation
        </h1>
        
        <div className="how-it-works-wrapper" ref={popoverRef}>
          <a href="#" className="how-it-works" onClick={toggleHowItWorks}>How it works?</a>
          
          {showHowItWorks && (
            <div className="how-it-works-popover animate-fade-in">
              <ul className="popover-list">
                <li>See your capital gains for FY 2024-25 in the left card</li>
                <li>Check boxes for assets you plan on selling to reduce your tax liability</li>
                <li>Instantly see your updated tax liability in the right card</li>
              </ul>
              <p className="popover-pro-tip">
                <strong>Pro tip:</strong> Experiment with different combinations of your holdings to optimize your tax liability
              </p>
            </div>
          )}
        </div>
      </div>
      
      <div className="disclaimer-banner flex-col">
        <div 
          className="disclaimer-header flex items-center justify-between"
          onClick={() => setIsDisclaimerExpanded(!isDisclaimerExpanded)}
        >
          <div className="flex items-center gap-2">
            <Info size={18} className="info-icon" />
            <span className="disclaimer-text">Important Notes And Disclaimers</span>
          </div>
          {isDisclaimerExpanded ? (
            <ChevronUp size={20} className="chevron-icon" />
          ) : (
            <ChevronDown size={20} className="chevron-icon" />
          )}
        </div>
        
        {isDisclaimerExpanded && (
          <div className="disclaimer-content animate-fade-in">
            <ul className="disclaimer-list">
              <li>
                <strong>Price Source Disclaimer:</strong> Please note that the current price of your coins may differ from the prices listed on specific exchanges. This is because we use CoinGecko as our default price source for certain exchanges, rather than fetching prices directly from the exchange.
              </li>
              <li>
                <strong>Country-specific Availability:</strong> Tax loss harvesting may <strong>not be supported in all countries</strong>. We strongly recommend consulting with your local tax advisor or accountant before performing any related actions on your exchange.
              </li>
              <li>
                <strong>Utilization of Losses:</strong> Tax loss harvesting typically allows you to offset capital gains. However, if you have <strong>zero or no applicable crypto capital gains</strong>, the usability of these harvested losses may be limited. Kindly confirm with your tax advisor how such losses can be applied in your situation.
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};
