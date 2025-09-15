import React, { useEffect, useState } from 'react';
import axios from 'axios';
import MetricCard from './components/MetricCard';
import TradesTable from './components/TradesTable';
import PLChart from './components/PLChart';

export default function App() {
  const [metrics, setMetrics] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get('https://journalyst-backend.onrender.com/analytics')
      .then(res => setMetrics(res.data))
      .catch(() => setError('Could not fetch analytics.'));
  }, []);

  if(error) return <div>{error}</div>;
  if(!metrics) return <div>Loading...</div>;

  return (
    <div className="dashboard-container" style={{ maxWidth: 900, margin: 'auto', padding: 16 }}>
      <h1>Mini Trading Analytics Dashboard</h1>
      <div className="metrics-grid" style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
        <MetricCard label="Win Rate" value={`${metrics.winRate}%`} positive={metrics.winRate > 50} />
        <MetricCard label="Profit Factor" value={metrics.profitFactor} positive={metrics.profitFactor > 1} />
        <MetricCard label="Average Return" value={`${metrics.avgReturn}%`} positive={metrics.avgReturn > 0}/>
        <MetricCard label="Max Drawdown" value={`${metrics.maxDrawdown}%`} positive={metrics.maxDrawdown > -10}/>
        <MetricCard label="Total Trades" value={metrics.totalTrades} />
        <MetricCard label="Winning Trades" value={metrics.winningTrades} positive />
        <MetricCard label="Losing Trades" value={metrics.losingTrades} positive={false} />
        <MetricCard label="Longest Win Streak" value={metrics.longestWinStreak} positive />
        <MetricCard label="Longest Loss Streak" value={metrics.longestLossStreak} positive={false} />
        <MetricCard label="Sharpe Ratio" value={metrics.sharpeRatio}/>
        <MetricCard
          label="P/L Breakdown"
          value={`₹${metrics.plBreakdown.currency} (${metrics.plBreakdown.percentage}%)`}
          positive={metrics.plBreakdown.currency > 0}
        />
      </div>
      <div style={{ margin: '32px 0' }}>
        <PLChart trades={metrics.recentTrades} />
      </div>
      <TradesTable trades={metrics.recentTrades} />
    </div>
  );
}
