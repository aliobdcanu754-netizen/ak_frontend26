import React, { useState } from 'react';

const News = () => {
  // Mock Data for News
  const newsData = [
    { id: 1, title: "Bitcoin hits new resistance level at $48,000", time: "2 hours ago", impact: "High", color: "#4ade80" },
    { id: 2, title: "US Inflation data released: Markets react positively", time: "5 hours ago", impact: "Medium", color: "#38bdf8" },
    { id: 3, title: "Gold prices drop as dollar strengthens", time: "1 day ago", impact: "Low", color: "#f87171" },
    { id: 4, title: "Ethereum 2.0 update scheduled for next month", time: "1 day ago", impact: "High", color: "#4ade80" },
  ];

  // Mock Data for Trading Signals
  const signals = [
    { symbol: "EUR/USD", action: "SELL", price: 1.0850, time: "10:30 AM" },
    { symbol: "GBP/USD", action: "BUY", price: 1.2400, time: "09:15 AM" },
    { symbol: "XAU/USD", action: "BUY", price: 1955.00, time: "08:45 AM" },
    { symbol: "BTC/USD", action: "HOLD", price: 46200, time: "08:00 AM" },
  ];

  return (
    <div className="container">
      <h1>Market Insights</h1>

      <div style={layoutStyle}>
        
        {/* LEFT COLUMN: NEWS */}
        <div className="news-section" style={sectionStyle}>
          <h2 style={{ borderBottom: '1px solid #334155', paddingBottom: '10px' }}>📰 Latest News</h2>
          <div className="news-list">
            {newsData.map(item => (
              <div key={item.id} style={cardStyle}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{item.time}</span>
                  <span style={{ color: item.color, fontWeight: 'bold', fontSize: '0.8rem' }}>{item.impact} Impact</span>
                </div>
                <h3 style={{ fontSize: '1.1rem', margin: '10px 0' }}>{item.title}</h3>
                <button style={readMoreBtn}>Read More</button>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: SIGNALS */}
        <div className="signals-section" style={sectionStyle}>
          <h2 style={{ borderBottom: '1px solid #334155', paddingBottom: '10px' }}>⚡ Trading Signals</h2>
          <div className="signal-list">
            {signals.map((sig, index) => (
              <div key={index} style={signalCardStyle}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <h3 style={{ margin: 0 }}>{sig.symbol}</h3>
                  <span style={{ 
                    backgroundColor: sig.action === 'BUY' ? '#4ade80' : sig.action === 'SELL' ? '#f87171' : '#94a3b8',
                    color: '#0f172a',
                    padding: '4px 12px',
                    borderRadius: '4px',
                    fontWeight: 'bold'
                  }}>
                    {sig.action}
                  </span>
                </div>
                <p style={{ margin: '10px 0 0 0', color: '#94a3b8' }}>Entry: <span style={{ color: '#fff' }}>{sig.price}</span></p>
                <p style={{ fontSize: '0.8rem', color: '#64748b' }}>Posted: {sig.time}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

// --- INTERNAL STYLES ---
const layoutStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
  gap: '2rem',
  marginTop: '2rem',
  textAlign: 'left'
};

const sectionStyle = {
  background: '#1e293b',
  padding: '20px',
  borderRadius: '12px',
  border: '1px solid #334155'
};

const cardStyle = {
  background: '#0f172a',
  padding: '15px',
  marginBottom: '15px',
  borderRadius: '8px',
  borderLeft: '4px solid #38bdf8'
};

const signalCardStyle = {
  background: '#0f172a',
  padding: '15px',
  marginBottom: '15px',
  borderRadius: '8px',
  border: '1px solid #334155'
};

const readMoreBtn = {
  background: 'transparent',
  border: '1px solid #38bdf8',
  color: '#38bdf8',
  padding: '5px 10px',
  fontSize: '0.8rem',
  cursor: 'pointer',
  borderRadius: '4px',
  marginTop: '5px'
};

export default News;