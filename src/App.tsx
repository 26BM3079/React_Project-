import { Navigate, Route, Routes } from 'react-router-dom'

import NavigationBar from './components/NavigationBar'
import AddEvent from './pages/AddEvent'
import EventDetails from './pages/EventDetails'
import Events from './pages/Events'
import UpdateEvent from './pages/UpdateEvent'
import './App.css'

const App = () => {
  return (
    <div className="app-shell">
      <NavigationBar />
      <main className="content">
        <Routes>
          <Route path="/" element={<Navigate to="/events" replace />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:id" element={<EventDetails />} />
          <Route path="/events/:id/edit" element={<UpdateEvent />} />
          <Route path="/add" element={<AddEvent />} />
          <Route path="*" element={<Navigate to="/events" replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
