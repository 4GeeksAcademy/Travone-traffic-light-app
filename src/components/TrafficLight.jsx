import { useState, useEffect } from 'react'
import './TrafficLight.css'

function TrafficLight() {
  const [color, setColor] = useState("red")
  const [hasPurple, setHasPurple] = useState(false)
  const [isAutoCycling, setIsAutoCycling] = useState(true)

  const colors = hasPurple ? ["red", "yellow", "green", "purple"] : ["red", "yellow", "green"]

  // Auto-cycle on load
  useEffect(() => {
    if (isAutoCycling) {
      const interval = setInterval(() => {
        setColor(prevColor => {
          const currentIndex = colors.indexOf(prevColor)
          const nextIndex = (currentIndex + 1) % colors.length
          return colors[nextIndex]
        })
      }, 1500) // Change every 1.5 seconds

      return () => clearInterval(interval)
    }
  }, [colors, isAutoCycling])

  const cycleColor = () => {
    const currentIndex = colors.indexOf(color)
    const nextIndex = (currentIndex + 1) % colors.length
    setColor(colors[nextIndex])
  }

  const toggleAutoCycle = () => {
    setIsAutoCycling(!isAutoCycling)
  }

  const addPurple = () => {
    setHasPurple(true)
    if (!hasPurple) {
      setColor("purple")
    }
  }

  const renderLight = (lightColor) => {
    const isActive = color === lightColor
    const className = `light ${lightColor} ${isActive ? 'glow' : ''}`
    
    return (
      <div
        key={lightColor}
        className={className}
        onClick={() => setColor(lightColor)}
        style={{
          color: isActive ? '#ffa502' : (
            lightColor === 'red' ? '#ff4757' :
            lightColor === 'yellow' ? '#ffa502' :
            lightColor === 'green' ? '#2ed573' :
            '#a55eea'
          )
        }}
      />
    )
  }

  return (
    <div className="traffic-light-wrapper">
      <div className="traffic-light-container">
        {colors.map(renderLight)}
      </div>
      
      <div className="current-color">
        Current: <span style={{color: 
          color === 'red' ? '#ff4757' :
          color === 'yellow' ? '#ffa502' :
          color === 'green' ? '#2ed573' :
          '#a55eea'
        }}>{color.toUpperCase()}</span>
      </div>
      
      <div className="controls">
        <button className="btn cycle" onClick={cycleColor}>
          🔄 Manual Cycle
        </button>
        <button className="btn" onClick={toggleAutoCycle}>
          {isAutoCycling ? '⏸️ Stop Auto' : '▶️ Start Auto'}
        </button>
        {!hasPurple && (
          <button className="btn purple" onClick={addPurple}>
            ✨ Add Purple Light
          </button>
        )}
      </div>
    </div>
  )
}

export default TrafficLight