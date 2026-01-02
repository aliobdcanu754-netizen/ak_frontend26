import React, { useState, useEffect } from 'react';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const Home = () => {
  // --- STATE FOR MOCK DATA ---
  const [btcPrice, setBtcPrice] = useState(45000);
  const [btcData, setBtcData] = useState(generateInitialData(45000));

  const [goldPrice, setGoldPrice] = useState(1950);
  const [goldData, setGoldData] = useState(generateInitialData(1950));

  // Helper to create empty chart data initially
  function generateInitialData(startPrice) {
    const data = [];
    for (let i = 0; i < 10; i++) {
      data.push({ time: `00:0${i}`, price: startPrice });
    }
    return data;
  }

  // --- SIMULATION EFFECT ---
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const timeString = `${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`;

      // Simulate BTC Movement (Volatile)
      setBtcPrice((prev) => {
        const change = (Math.random() * 100) - 50; // Random move between -50 and +50
        const newPrice = prev + change;
        
        setBtcData((prevData) => {
          // Keep only last 20 data points for performance
          const newData = [...prevData, { time: timeString, price: newPrice }];
          return newData.slice(-20);
        });
        return newPrice;
      });

      // Simulate Gold Movement (Stable)
      setGoldPrice((prev) => {
        const change = (Math.random() * 4) - 2; // Random move between -2 and +2
        const newPrice = prev + change;

        setGoldData((prevData) => {
          const newData = [...prevData, { time: timeString, price: newPrice }];
          return newData.slice(-20);
        });
        return newPrice;
      });

    }, 1000); // Update every 1 second

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container">
      <h1>Market Watch</h1>
      
      {/* 1. PRICE TICKERS */}
      <div className="ticker-board">
        
        {/* BTC Ticker */}
        <div className="ticker-card">
          <h3>Bitcoin (BTC)</h3>
          <h2 className={btcData[btcData.length - 1].price >= (btcData[btcData.length - 2]?.price || 0) ? "price-up" : "price-down"}>
            ${btcPrice.toFixed(2)}
          </h2>
        </div>

        {/* Gold Ticker */}
        <div className="ticker-card">
          <h3>Gold (XAU)</h3>
          <h2 className={goldData[goldData.length - 1].price >= (goldData[goldData.length - 2]?.price || 0) ? "price-up" : "price-down"}>
            ${goldPrice.toFixed(2)}
          </h2>
        </div>
      </div>

      {/* 2. CHARTS SECTION */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', 
        gap: '2rem', 
        margin: '3rem auto' 
      }}>

        {/* Chart 1: BTC */}
        <div className="chart-container" style={chartBoxStyle}>
          <div style={{display:'flex', justifyContent:'space-between', marginBottom:'10px'}}>
             <h3 style={{ margin: 0, color: '#38bdf8' }}>BTC/USD</h3>
             <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Live 1s Interval</span>
          </div>
          
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={btcData}>
              <defs>
                <linearGradient id="colorBtc" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#38bdf8" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
              <XAxis dataKey="time" stroke="#94a3b8" tick={{fontSize: 10}} minTickGap={30} />
              <YAxis domain={['auto', 'auto']} stroke="#94a3b8" tick={{fontSize: 10}} width={40} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #38bdf8', borderRadius: '5px' }} 
                itemStyle={{ color: '#38bdf8' }}
                labelStyle={{ color: '#fff' }}
              />
              <Area type="monotone" dataKey="price" stroke="#38bdf8" strokeWidth={2} fill="url(#colorBtc)" isAnimationActive={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Chart 2: Gold */}
        <div className="chart-container" style={chartBoxStyle}>
          <div style={{display:'flex', justifyContent:'space-between', marginBottom:'10px'}}>
             <h3 style={{ margin: 0, color: '#fbbf24' }}>XAU/USD (Gold)</h3>
             <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Live 1s Interval</span>
          </div>

          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={goldData}>
              <defs>
                <linearGradient id="colorGold" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#fbbf24" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
              <XAxis dataKey="time" stroke="#94a3b8" tick={{fontSize: 10}} minTickGap={30} />
              <YAxis domain={['auto', 'auto']} stroke="#94a3b8" tick={{fontSize: 10}} width={40} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #fbbf24', borderRadius: '5px' }} 
                itemStyle={{ color: '#fbbf24' }}
                labelStyle={{ color: '#fff' }}
              />
              <Area type="monotone" dataKey="price" stroke="#fbbf24" strokeWidth={2} fill="url(#colorGold)" isAnimationActive={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
};

// Inline style for the chart box to keep it contained
const chartBoxStyle = {
  height: '350px',
  background: '#1e293b', // Matches --bg-card
  borderRadius: '12px',
  padding: '20px',
  boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
  border: '1px solid #334155',
  display: 'flex',
  flexDirection: 'column'
};

export default Home;