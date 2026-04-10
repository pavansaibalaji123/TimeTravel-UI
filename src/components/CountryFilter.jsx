import React, { useState } from 'react';
import { getCountries, getEventsByCountry } from '../data/eventsDatabase';

const CountryFilter = ({ onCountrySelect, selectedCountry }) => {
  const countries = getCountries();
  const [isOpen, setIsOpen] = useState(false);

  const handleCountrySelect = (country) => {
    onCountrySelect(country);
    setIsOpen(false);
  };

  const handleViewAll = () => {
    onCountrySelect(null);
    setIsOpen(false);
  };

  return (
    <div className="country-filter-container">
      <div className="country-dropdown">
        <button 
          className="country-dropdown-btn"
          onClick={() => setIsOpen(!isOpen)}
        >
          🌍 {selectedCountry ? `${selectedCountry} Events` : 'All Events'}
          <span className="dropdown-arrow">{isOpen ? '▼' : '▶'}</span>
        </button>

        {isOpen && (
          <div className="country-dropdown-menu">
            <button 
              className={`country-option ${!selectedCountry ? 'active' : ''}`}
              onClick={handleViewAll}
            >
              📋 All Events
            </button>
            {countries.map(country => (
              <button
                key={country}
                className={`country-option ${selectedCountry === country ? 'active' : ''}`}
                onClick={() => handleCountrySelect(country)}
              >
                {country === 'India' && '🇮🇳'}
                {country === 'Global' && '🌍'}
                {country !== 'India' && country !== 'Global' && '🌎'}
                {' '}{country}
              </button>
            ))}
          </div>
        )}
      </div>

      {selectedCountry && (
        <div className="country-info">
          <p className="country-stats">
            {selectedCountry}: {getEventsByCountry(selectedCountry).length} events
          </p>
        </div>
      )}
    </div>
  );
};

export default CountryFilter;
