import './App.css'
import Dashboard from './Components/Dashboard'
import Navbar from './Components/Navbar'
import ProfileProvider from './Context/ProfileContext'

function App() {

  return (
    <ProfileProvider>
      <Navbar />
      <Dashboard />
    </ProfileProvider>
  )
}

export default App

