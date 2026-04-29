import { useState } from 'react';
import SecurityArchitecture from './SecurityArchitecture';
import CybersecurityPosture from './CybersecurityPosture';
import './App.css';

function App() {
  const [activeView, setActiveView] = useState('architecture');


  return (
    <div className="app-container">
      <div className="nav-bar">
        <button
          className={`nav-button ${activeView === 'architecture' ? 'active' : ''}`}
          onClick={() => setActiveView('architecture')}
        >
          AI-Native Security Architecture
        </button>
        <button
          className={`nav-button ${activeView === 'posture' ? 'active' : ''}`}
          onClick={() => setActiveView('posture')}
        >
          Cybersecurity Posture Framework
        </button>
      </div>

      <div className="content-container">
        {activeView === 'architecture' && <SecurityArchitecture />}
        {activeView === 'posture' && <CybersecurityPosture />}
      </div>
    </div>
  );
}

export default App;
