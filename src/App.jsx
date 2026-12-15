import './App.css'
import MainApp from './Page/MainApp.jsx'
import { AuthProvider } from './Component/AuthProvider.jsx'

function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  )
}

export default App
