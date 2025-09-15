import React from 'react';

export default function MetricCard({ label, value, positive = null }) {
  let badgeStyle = {};
  if (positive === true) badgeStyle = { background: '#16a34a', color: 'white' };
  else if (positive === false) badgeStyle = { background: '#ef4444', color: 'white' };

  return (
    <div
      style={{
        minWidth: 150,
        flex: 1,
        background: '#f3f4f6',
        borderRadius: 8,
        padding: 16,
        boxShadow: '0 1px 4px #eee',
        position: 'relative',
      }}
    >
      <span style={{ fontSize: 14, color: '#374151' }}>{label}</span>
      <div style={{ fontSize: 22, fontWeight: 600 }}>{value}</div>
      {positive !== null && (
        <span
          style={{
            ...badgeStyle,
            padding: '3px 8px',
            borderRadius: 5,
            fontSize: 12,
            position: 'absolute',
            top: 12,
            right: 12,
          }}
        >
          {positive ? 'Good' : 'Needs Work'}
        </span>
      )}
    </div>
  );
}
