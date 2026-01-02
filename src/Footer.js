import React, { useState, useEffect } from 'react';
import {
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area
} from 'recharts';

const Home = () => {
  const [btcPrice, setBtcPrice] = useState(45000);
  const [btcData, setBtcData] = useState(generateInitialData(45000));
  const [goldPrice, setGoldPrice] = useState(1950);
  const [goldData, setGoldData] = useState(generateInitialData(1950));

  function generateInitialData(startPrice) {
    const data = [];
    for (let i = 0; i < 5; i++) {
      data.push({ time: `10:0${i}`, price: startPrice });
    }
    return data;
  }

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const timeString = `${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`;

      setBtcPrice((prev) => {
        const change = (Math.random() * 100) - 50; 
        const newPrice = prev + change;
        setBtcData((prevData) => [...prevData, { time: timeString, price: newPrice }].slice(-20));
        return newPrice;
      });

      setGoldPrice((prev) => {
        const change = (Math.random() * 4) - 2; 
        const newPrice = prev + change;
        setGoldData((prevData) => [...prevData, { time: timeString, price: newPrice }].slice(-20));
        return newPrice;
      });
    }, 1000); 
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container">
      <h1>Market Watch</h1>
      
      <div className="ticker-board">
        <div className="ticker-card">
          <h3>Bitcoin (BTC)</h3>
          <h2 className={btcData[btcData.length - 1].price >= (btcData[btcData.length - 2]?.price || 0) ? "price-up" : "price-down"}>
            ${btcPrice.toFixed(2)}
          </h2>
        </div>
        <div className="ticker-card">
          <h3>Gold (XAU)</h3>
          <h2 className={goldData[goldData.length - 1].price >= (goldData[goldData.length - 2]?.price || 0) ? "price-up" : "price-down"}>
            ${goldPrice.toFixed(2)}
          </h2>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', margin: '3rem auto' }}>
        {/* BTC Chart */}
        <div className="chart-container" style={chartBoxStyle}>
          <h3 style={{ textAlign: 'left', marginLeft: '10px' }}>BTC/USD</h3>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={btcData}>
              <defs>
                <linearGradient id="colorBtc" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#38bdf8" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="time" hide />
              <YAxis domain={['auto', 'auto']} hide />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #38bdf8' }} />
              <Area type="monotone" dataKey="price" stroke="#38bdf8" fill="url(#colorBtc)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Gold Chart */}
        <div className="chart-container" style={chartBoxStyle}>
          <h3 style={{ textAlign: 'left', marginLeft: '10px' }}>XAU/USD</h3>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={goldData}>
              <defs>
                <linearGradient id="colorGold" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#fbbf24" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="time" hide />
              <YAxis domain={['auto', 'auto']} hide />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #fbbf24' }} />
              <Area type="monotone" dataKey="price" stroke="#fbbf24" fill="url(#colorGold)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

const chartBoxStyle = {
  height: '300px',
  background: '#1e293b',
  borderRadius: '10px',
  padding: '10px',
  border: '1px solid #334155'
};

export default Home;