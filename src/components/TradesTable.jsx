import React from 'react';

export default function TradesTable({ trades }) {
  return (
    <div style={{ overflowX: 'auto', background: '#fff', borderRadius: 8, boxShadow: '0 1px 4px #eee', padding: 12 }}>
      <h2>Recent 10 Trades</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f3f4f6' }}>
            <th>Date</th>
            <th>Direction</th>
            <th>Result</th>
            <th>Amount</th>
            <th>Return (%)</th>
          </tr>
        </thead>
        <tbody>
          {trades.map(trade => (
            <tr key={trade.id} style={{ background: trade.result === 'Win' ? '#bbf7d0' : '#fee2e2' }}>
              <td>{trade.date}</td>
              <td>{trade.direction}</td>
              <td>{trade.result}</td>
              <td>₹{trade.amount}</td>
              <td>{trade.return}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
