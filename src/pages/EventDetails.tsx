import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import type { EventItem } from '../api/api'
import { getEventById } from '../api/api'

const EventDetails = () => {
  const { id } = useParams<{ id: string }>()
  const eventId = id ?? ''
  const [event, setEvent] = useState<EventItem | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!eventId) {
      setError('Event does not exist')
      setLoading(false)
      return
    }

    const fetchEvent = async () => {
      try {
        const data = await getEventById(eventId)
        if (!data) {
          setError('Event does not exist')
        } else {
          setEvent(data)
        }
      } catch (err) {
        console.error(err)
        setError('Event does not exist')
      } finally {
        setLoading(false)
      }
    }

    fetchEvent()
  }, [eventId])

  const fallbackImg =
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=60'

  const imageUrl =
    event && event.img
      ? event.img.startsWith('http')
        ? event.img
        : `/images/${event.img}`
      : fallbackImg

  return (
    <section className="page">
      <div className="page-head">
        <p className="eyebrow">Event details</p>
        <h1>{event?.name ?? 'Event overview'}</h1>
      </div>

      {loading && <div className="status-card">Loading event…</div>}
      {error && <div className="status-card error">{error}</div>}

      {!loading && !error && event && (
        <div className="event-details">
          <div className="details-image">
            <img src={imageUrl || fallbackImg} alt={event.name} />
          </div>
          <div className="details-body">
            <h2>{event.name}</h2>
            <p className="event-description">{event.description}</p>
            <div className="event-meta">
              <div>
                <span className="meta-label">Price:</span> {event.price} dt
              </div>
              <div>
                <span className="meta-label">Number of tickets:</span>{' '}
                {event.nbTickets}
              </div>
              <div>
                <span className="meta-label">Number of participants:</span>{' '}
                {event.nbParticipants}
              </div>
            </div>
            <div className="details-actions">
              <Link className="btn secondary" to={`/events/${event.id}/edit`}>
                Update
              </Link>
              <Link className="btn outline" to="/events">
                Back to list
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default EventDetails
