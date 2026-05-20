import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import AssetDetail from './pages/AssetDetail'
import Transactions from './pages/Transactions'
import Analytics from './pages/Analytics'
import Exchange from './pages/Exchange'

function App() {
  return (
    <Router>
      <Layout />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/assets" element={<AssetDetail />} />
        <Route path="/transactions" element={<Transactions />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/exchange" element={<Exchange />} />
      </Routes>
    </Router>
  )
}

export default App
