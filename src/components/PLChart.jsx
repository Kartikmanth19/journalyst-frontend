import React from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';

ChartJS.register(LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function PLChart({ trades }) {
  const data = {
    labels: trades.map(trade => trade.date),
    datasets: [{
      label: 'Trade P/L',
      data: trades.map(trade => Number(trade.amount)),
      fill: false,
      borderColor: '#3b82f6',
      backgroundColor: '#2563eb20',
      tension: 0.3,
      pointBackgroundColor: trades.map(trade => trade.result === 'Win' ? '#16a34a' : '#ef4444')
    }]
  };

  const options = {
    responsive: true,
    plugins: {
      tooltip: { enabled: true },
      legend: { display: false }
    },
    scales: {
      y: { beginAtZero: true }
    }
  };

  return (
    <div style={{ background: '#fff', padding: 16, borderRadius: 8 }}>
      <h2>P/L Breakdown (Recent 10 Trades)</h2>
      <Line data={data} options={options} />
    </div>
  );
}
