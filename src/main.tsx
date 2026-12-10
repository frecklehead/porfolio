import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App initialRoute={window.location.pathname === "/my-art" ? "/my-art" : "/"} initialWide={window.matchMedia("(min-width: 768px)").matches} />
  </React.StrictMode>,
)
