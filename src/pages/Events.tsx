import { useEffect, useState } from 'react'

import {
  deleteEvent,
  getAllEvents,
  toggleEventLike,
} from '../api/api'
import type { EventId, EventItem } from '../api/api'
import EventCard from '../components/EventCard'

const Events = () => {
  const [events, setEvents] = useState<EventItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const data = await getAllEvents()
        setEvents(data)
        setError(null)
      } catch (err) {
        console.error(err)
        setError('Failed to load events from the API.')
      } finally {
        setLoading(false)
      }
    }

    fetchEvents()
  }, [])

  const handleDelete = async (id: EventId) => {
    try {
      await deleteEvent(id)
      setEvents((prev) => prev.filter((event) => event.id !== id))
    } catch (err) {
      console.error(err)
      setError('Unable to delete the event. Please try again.')
    }
  }

  const handleLike = async (event: EventItem) => {
    try {
      const updated = await toggleEventLike(event)
      if (!updated || !updated.id) return

      setEvents((prev) =>
        prev.map((item) => (item.id === updated.id ? updated : item)),
      )
    } catch (err) {
      console.error(err)
      setError('Unable to update the like status right now.')
    }
  }

  return (
    <section className="page">
      <div className="page-head">
        <div>
          <p className="eyebrow">Events</p>
          <h1>Discover our curated list of events</h1>
          <p className="lede">
            Browse the catalogue, check the details, update or remove entries
            while the JSON server keeps your data in sync.
          </p>
        </div>
      </div>

      {loading && <div className="status-card">Loading events…</div>}
      {error && <div className="status-card error">{error}</div>}

      {!loading && !error && events.length === 0 && (
        <div className="status-card">No events available yet.</div>
      )}

      <div className="events-grid">
        {events.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            onDelete={handleDelete}
            onLike={handleLike}
          />
        ))}
      </div>
    </section>
  )
}

export default Events
