import React from 'react'

export default function Footer({ className = '' }) {
  const year = new Date().getFullYear()
  return (
    <footer className={`app-footer ${className}`}>
      <div className="footer-inner">
        <div className="footer-left">
          <span className="copyright">© {year} Khwahish Sharma</span>
          <span className="sep">•</span>
          <span className="rights">All rights reserved</span>
        </div>
        <div className="footer-right">
          <small className="version">v1.0</small>
        </div>
      </div>
    </footer>
  )
}
