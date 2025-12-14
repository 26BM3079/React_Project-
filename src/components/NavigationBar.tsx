import { NavLink } from 'react-router-dom'

import './NavigationBar.css'

const NavigationBar = () => {
  return (
    <header className="nav-bar">
      <div className="nav-brand">MyEvents</div>
      <nav className="nav-links">
        <NavLink
          to="/events"
          className={({ isActive }) =>
            isActive ? 'nav-link active' : 'nav-link'
          }
          end
        >
          Events
        </NavLink>
        <NavLink
          to="/add"
          className={({ isActive }) =>
            isActive ? 'nav-link primary-link active' : 'nav-link primary-link'
          }
        >
          Add New Event
        </NavLink>
      </nav>
    </header>
  )
}

export default NavigationBar
