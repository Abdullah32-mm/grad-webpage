import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function Slice({ position = 'center' }) {
  // position: 'left' | 'center' | 'right' or custom object-position
  let objPos = '50% 50%'
  if (position === 'left') objPos = '20% 50%'
  if (position === 'right') objPos = '80% 50%'

  return (
    <div className="slice-wrap" aria-hidden>
      <img src={heroImg} alt="slice" style={{ objectPosition: objPos }} />
    </div>
  )
}

function App() {
  const [count, setCount] = useState(0)
  const [page, setPage] = useState('home')

  return (
    <>
      <nav className="site-nav" aria-label="Main navigation">
        <button onClick={() => setPage('home')} className={page === 'home' ? 'active' : ''}>
          Home
        </button>
        <button onClick={() => setPage('slice1')} className={page === 'slice1' ? 'active' : ''}>
          Slice 1
        </button>
        <button onClick={() => setPage('slice2')} className={page === 'slice2' ? 'active' : ''}>
          Slice 2
        </button>
        <button onClick={() => setPage('slice3')} className={page === 'slice3' ? 'active' : ''}>
          Slice 3
        </button>
      </nav>

      <section id="center">
        {page === 'home' && (
          <>
            <div className="hero">
              <img src={heroImg} className="base" width="270" height="279" alt="Hero" />
              <img src={reactLogo} className="framework" alt="React logo" />
              <img src={viteLogo} className="vite" alt="Vite logo" />
            </div>
            <div>
              <h1>Get started</h1>
              <p>
                Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
              </p>
            </div>
            <button
              type="button"
              className="counter"
              onClick={() => setCount((c) => c + 1)}
            >
              Count is {count}
            </button>
          </>
        )}

        {page === 'slice1' && (
          <div>
            <h1>Slice 1</h1>
            <p>Left portion of the image.</p>
            <Slice position="left" />
          </div>
        )}

        {page === 'slice2' && (
          <div>
            <h1>Slice 2</h1>
            <p>Center portion of the image.</p>
            <Slice position="center" />
          </div>
        )}

        {page === 'slice3' && (
          <div>
            <h1>Slice 3</h1>
            <p>Right portion of the image.</p>
            <Slice position="right" />
          </div>
        )}
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank" rel="noreferrer">
                <img className="logo" src={viteLogo} alt="Vite" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank" rel="noreferrer">
                <img className="button-icon" src={reactLogo} alt="React" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank" rel="noreferrer">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank" rel="noreferrer">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank" rel="noreferrer">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank" rel="noreferrer">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
