import React from 'react';
import TemperatureDisplay from './TemperatureDisplay'; // Import the component
import './App.css'; // Optional for external styling

function App() {
  return (
    <div className="App">
      {/* Change the temperature value to test */}
      <TemperatureDisplay temperature={32} />
      <TemperatureDisplay temperature={10} />
      <TemperatureDisplay temperature={22} />
    </div>
  );
}

export default App;
