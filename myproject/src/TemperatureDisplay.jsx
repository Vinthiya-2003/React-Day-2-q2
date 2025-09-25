import React from 'react';

function TemperatureDisplay({ temperature }) {
  let status = '';

  if (temperature > 30) {
    status = 'Hot';
  } else if (temperature < 15) {
    status = 'Cold';
  } else {
    status = 'Normal';
  }

  // Inline styling based on temperature status
  const style = {
    padding: '20px',
    textAlign: 'center',
    borderRadius: '8px',
    color: 'white',
    backgroundColor:
      status === 'Hot' ? 'red' :
      status === 'Cold' ? 'blue' :
      'green'
  };

  return (
    <div style={style}>
      <h2>Temperature: {temperature}°C</h2>
      <h3>Status: {status}</h3>
    </div>
  );
}

export default TemperatureDisplay;
