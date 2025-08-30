import React from 'react';

const TemperatureDisplay = ({ temperature }) => {
  let status = '';
  let color = '';

  if (temperature > 30) {
    status = 'Hot';
    color = 'text-red-600';
  } else if (temperature < 15) {
    status = 'Cold';
    color = 'text-blue-600';
  } else {
    status = 'Normal';
    color = 'text-green-600';
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <h1 className="text-2xl font-bold mb-4">Temperature Checker</h1>
      <div className={`text-4xl font-semibold ${color}`}>
        {temperature}°C - {status}
      </div>
    </div>
  );
};

export default TemperatureDisplay;
