import './App.css'

function App() {
  return (
    <main className="app-shell">
      <section className="hero">
        <div className="badge">Platformă AI de analiză sportivă</div>

        <h1>TactiQ</h1>

        <p className="subtitle">
          Înțelege meciul înainte să înceapă.
        </p>

        <p className="description">
          Analizează forma echipelor, golurile, cornerele și probabilitățile
          folosind statistici clare și explicații generate de AI.
        </p>

        <button className="primary-button">
          Analizează meciurile de azi
        </button>

        <div className="stats-grid">
          <div className="stat-card">
            <span>⚽</span>
            <strong>324</strong>
            <p>Meciuri analizate</p>
          </div>

          <div className="stat-card">
            <span>📊</span>
            <strong>18</strong>
            <p>Ligi monitorizate</p>
          </div>

          <div className="stat-card">
            <span>🤖</span>
            <strong>AI</strong>
            <p>Explicații în română</p>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App