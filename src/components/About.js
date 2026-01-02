import React, { useState, useContext } from 'react';
import { UserContext } from '../UserContext'; // Ensure this path matches your folder structure

const About = () => {
  // Get current user from context
  const { user } = useContext(UserContext);

  // State for Modal and Form
  const [showModal, setShowModal] = useState(false);
  const [reportText, setReportText] = useState('');
  const [loading, setLoading] = useState(false);

  // ---------------------------------------------------------
  // 🟢 FIXED FUNCTION: CONNECTS TO RENDER BACKEND
  // ---------------------------------------------------------
  const handleReportSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // ✅ CHANGE 1: Use the Render Backend URL
      // ✅ CHANGE 2: Ensure it points to /api/report
      const response = await fetch('https://ak-trading-backend.onrender.com/api/report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: user || 'Guest', // Send 'Guest' if user is not logged in
          message: reportText
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("✅ Report sent to support team!");
        setReportText(''); 
        setShowModal(false); 
      } else {
        alert("❌ Error: " + (data.message || "Unknown error"));
      }

    } catch (error) {
      console.error("Report Error:", error);
      alert("❌ Failed to connect to server. The backend might be sleeping (wait 1 min) or offline.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>About AK Trading</h1>
   
      <div className="about-intro">
        <p>
          AK Trading is a leading global broker committed to providing a transparent and reliable trading environment. 
          We offer access to over 500 financial instruments including Forex, Stocks, Commodities, and Cryptocurrencies.
        </p>
      </div>

      <h2 className="section-title">Trading Conditions</h2>
      
      <div className="info-grid">
        
        <div className="info-card">
          <div className="icon">💸</div>
          <h3>0% Commission</h3>
          <p>
            Trade standard accounts with <strong>zero commission</strong> on Forex and Metals. 
            Our costs are built into our ultra-low spreads.
          </p>
        </div>
      
        <div className="info-card">
          <div className="icon">🔄</div>
          <h3>Swaps & Overnight</h3>
          <p>
            Swap fees are applied to positions held overnight.
            <br/>
            <span style={{color: '#4ade80'}}>✓ Swap-Free (Islamic)</span> accounts are available.
          </p>
        </div>

        <div className="info-card">
          <div className="icon">📉</div>
          <h3>Margin & Leverage</h3>
          <p>
            We offer dynamic leverage up to <strong>1:500</strong>. 
            Protect your balance with our automated risk management system.
          </p>
        </div>

      </div>
      
      {/* Report Button Section */}
      <div style={{ marginTop: '3rem', borderTop: '1px solid #334155', paddingTop: '2rem' }}>
        <p>Encountering technical difficulties?</p>
        <button className="report-btn" onClick={() => setShowModal(true)}>
          ⚠️ Report a Problem
        </button>
      </div>

      {/* The Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Report an Issue</h2>
            <p style={{marginBottom: '10px', color: '#94a3b8'}}>
              Reporting as: <strong>{user || 'Guest'}</strong>
            </p>
            <form onSubmit={handleReportSubmit}>
              <textarea 
                rows="5" 
                placeholder="Describe the bug or issue..." 
                value={reportText}
                onChange={(e) => setReportText(e.target.value)}
                required
              ></textarea>
              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="submit-btn" disabled={loading}>
                  {loading ? 'Sending...' : 'Submit Report'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default About;