import './App.css'
import CustomeDashboard from './Components/CustomeDashboard'

import ProfileProvider from './Context/Profile/ProfileProvider'

function App() {

  return (
    <ProfileProvider>
      {/* <Navbar />
      <Dashboard /> */}


      <CustomeDashboard />
    </ProfileProvider>
  )
}

export default App

