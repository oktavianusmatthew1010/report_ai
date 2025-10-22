import React from 'react';
import { BarChart3, MessageSquare, TrendingUp, CloudSun, Activity, Users } from 'lucide-react';
import { useWeatherContext } from '../context/WeatherContext';

const Header = ({ activeSection, onNavigate }) => {
  const { favorites, setSelectedCity } = useWeatherContext();
  return (
    <header className="sticky top-0 z-40 bg-[#121212] bg-opacity-95 backdrop-blur-sm shadow-lg transition-all duration-200">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between py-4">
          <div className="flex items-center mb-4 md:mb-0">
            <div className="w-10 h-10 bg-gradient-to-r from-[#E91E63] to-[#F06292] rounded-lg flex items-center justify-center mr-3">
              <BarChart3 className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Sales Reporting & Business Intelligence </h1>
              <p className="text-[#b3b3b3] text-sm">Cybermax Asia</p>
            </div>
          </div>
          
          <nav className="flex items-center overflow-x-auto pb-2 md:pb-0 space-x-1 md:space-x-2">
            <button 
              onClick={() => onNavigate('reports')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center space-x-2 ${activeSection === 'reports' ? 'bg-[#E91E63] text-white scale-105' : 'text-[#b3b3b3] hover:text-white hover:bg-[#282828]'}`}
            >
              <TrendingUp size={16} />
              <span>Dashboard</span>
            </button>
            <button 
              onClick={() => onNavigate('builder')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center space-x-2 ${activeSection === 'builder' ? 'bg-[#E91E63] text-white scale-105' : 'text-[#b3b3b3] hover:text-white hover:bg-[#282828]'}`}
            >
              <BarChart3 size={16} />
              <span>Customize Builder</span>
            </button>
            <button 
              onClick={() => onNavigate('weather')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center space-x-2 ${activeSection === 'weather' ? 'bg-[#E91E63] text-white scale-105' : 'text-[#b3b3b3] hover:text-white hover:bg-[#282828]'}`}
            >
              <CloudSun size={16} />
              <span>Weather</span>
            </button>
            <button 
              onClick={() => onNavigate('trends')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center space-x-2 ${activeSection === 'trends' ? 'bg-[#E91E63] text-white scale-105' : 'text-[#b3b3b3] hover:text-white hover:bg-[#282828]'}`}
            >
              <Activity size={16} />
              <span>Trends</span>
            </button>
            <button 
              onClick={() => onNavigate('competitors')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center space-x-2 ${activeSection === 'competitors' ? 'bg-[#E91E63] text-white scale-105' : 'text-[#b3b3b3] hover:text-white hover:bg-[#282828]'}`}
            >
              <Users size={16} />
              <span>Competitors</span>
            </button>
            <button 
              onClick={() => onNavigate('marketplace')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center space-x-2 ${activeSection === 'marketplace' ? 'bg-[#E91E63] text-white scale-105' : 'text-[#b3b3b3] hover:text-white hover:bg-[#282828]'}`}
            >
              <Activity size={16} />
              <span>Marketplace</span>
            </button>
            <button 
              onClick={() => onNavigate('bi')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center space-x-2 ${activeSection === 'bi' ? 'bg-[#E91E63] text-white scale-105' : 'text-[#b3b3b3] hover:text-white hover:bg-[#282828]'}`}
            >
              <BarChart3 size={16} />
              <span>Explorer</span>
            </button>
            <div className="px-4 py-2 rounded-full text-sm font-medium text-[#b3b3b3] flex items-center space-x-2">
              <MessageSquare size={16} />
              <span>AI Assistant</span>
            </div>
          </nav>
        </div>
        {favorites?.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-2">
            {favorites.map((name) => (
              <button
                key={name}
                onClick={() => { setSelectedCity(name); onNavigate('weather'); }}
                className="px-3 py-1 rounded-full text-xs bg-[#282828] text-[#b3b3b3] hover:bg-[#333]"
              >{name}</button>
            ))}
          </div>
        )}
        
        <div className="w-full hidden md:block">
          <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-[#333] to-transparent opacity-70"></div>
        </div>
      </div>
    </header>
  );
};

export default Header;