import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'

const style = document.createElement('style')
style.textContent = `
  * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
  body { font-family: 'Inter', sans-serif; background: #E9E6DA; color: #14213D; min-height: 100vh; }
  #root { max-width: 480px; margin: 0 auto; min-height: 100vh; background: #FBFAF6; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: none; } }
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
`
document.head.appendChild(style)

// Aviso visible solo en modo demo (datos simulados en este navegador)
if (process.env.REACT_APP_DEMO === '1') {
  const bar = document.createElement('div')
  bar.textContent = 'Modo demo · abre esta página en 3 pestañas para jugar como 3 jugadores'
  bar.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:50;background:#14213D;color:#fff;font:500 12px Inter,sans-serif;text-align:center;padding:7px 10px'
  document.body.appendChild(bar)
}

const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(<App />)
