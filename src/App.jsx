import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import TemperatureDisplay from './components/temperatureDisplay'

function App() {
  const currentTemperature = 31;

  return (
    <>
          <div>
      <TemperatureDisplay temperature={currentTemperature} />
    </div>
    </>
  )
}

export default App;
