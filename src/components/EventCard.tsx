import { Link } from 'react-router-dom'

import type { EventId, EventItem } from '../api/api'
import './EventCard.css'

type Props = {
  event: EventItem
  onDelete: (id: EventId) => Promise<void> | void
  onLike: (event: EventItem) => Promise<void> | void
}

const EventCard = ({ event, onDelete, onLike }: Props) => {
  const fallbackImg =
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=60'
  const imageUrl = event.img
    ? event.img.startsWith('http')
      ? event.img
      : `/images/${event.img}`
    : fallbackImg

  return (
    <article className="event-card">
      <div className="event-image">
        <img src={imageUrl || fallbackImg} alt={event.name} />
      </div>
      <div className="event-body">
        <Link to={`/events/${event.id}`} className="event-title">
          {event.name}
        </Link>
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
        <div className="event-actions">
          <button
            className={`btn ghost ${event.like ? 'liked' : ''}`}
            type="button"
            onClick={() => onLike(event)}
          >
            {event.like ? 'Liked' : 'Like'}
          </button>
          <Link to={`/events/${event.id}`} className="btn outline">
            Book an event
          </Link>
        </div>
        <div className="event-actions">
          <Link to={`/events/${event.id}/edit`} className="btn secondary">
            Update
          </Link>
          <button
            className="btn danger"
            type="button"
            onClick={() => event.id && onDelete(event.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  )
}

export default EventCard
