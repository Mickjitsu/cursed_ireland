

import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from 'react-router-dom'

import HomePage from './pages/HomePage'
import LocationsPage from './pages/LocationsPage'
import MythologyPage from './pages/MythologyPage'
import DarkHistoryPage from './pages/DarkHistoryPage'
import UnknownPage from './pages/UnknownPage'
import LocationDetailPage from './pages/LocationDetailPage'

import './App.css'

function App() {
  return (
    <BrowserRouter>

      <nav className="navbar">

        <Link to="/" className="logo">
          DARK IRELAND
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/locations">Haunted Locations</Link>
          <Link to="/mythology">Mythology</Link>
          <Link to="/dark-history">Dark History</Link>
          <Link to="/unknown">The Unknown</Link>
        </div>

      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/locations" element={<LocationsPage />} />
        <Route
          path="/locations/:slug"
          element={<LocationDetailPage />}
        />
        <Route path="/mythology" element={<MythologyPage />} />
        <Route path="/dark-history" element={<DarkHistoryPage />} />
        <Route path="/unknown" element={<UnknownPage />} />
      </Routes>

    </BrowserRouter>
  )
}

export default App
