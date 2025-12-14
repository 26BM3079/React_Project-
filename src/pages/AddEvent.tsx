import type { FormEvent } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import type { EventItem } from '../api/api'
import { addEvent } from '../api/api'

type EventForm = Omit<EventItem, 'id'>

const emptyEvent: EventForm = {
  name: '',
  description: '',
  img: '',
  price: 0,
  nbTickets: 0,
  nbParticipants: 0,
  like: false,
}

const AddEvent = () => {
  const navigate = useNavigate()
  const [form, setForm] = useState<EventForm>(emptyEvent)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleChange = (
    field: keyof EventForm,
    value: string | number | boolean,
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSaving(true)
    setError(null)

    try {
      await addEvent(form)
      navigate('/events')
    } catch (err) {
      console.error(err)
      setError('Unable to save the new event right now.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="page">
      <div className="page-head">
        <p className="eyebrow">Add Event</p>
        <h1>Add a new event to your list</h1>
        <p className="lede">
          Fill out the form to create a new event entry via the JSON server
          endpoint.
        </p>
      </div>

      {error && <div className="status-card error">{error}</div>}

      <form className="form-card" onSubmit={handleSubmit}>
        <label className="form-field">
          <span>Title</span>
          <input
            type="text"
            value={form.name}
            onChange={(e) => handleChange('name', e.target.value)}
            required
            placeholder="Festival de la médina de Tunis"
          />
        </label>

        <label className="form-field">
          <span>Description</span>
          <textarea
            value={form.description}
            onChange={(e) => handleChange('description', e.target.value)}
            required
            rows={3}
            placeholder="Add a short, meaningful description for the event"
          />
        </label>

        <label className="form-field">
          <span>Image URL</span>
          <input
            type="url"
            value={form.img}
            onChange={(e) => handleChange('img', e.target.value)}
            placeholder="https://images.unsplash.com/..."
          />
        </label>

        <div className="form-grid">
          <label className="form-field">
            <span>Price</span>
            <input
              type="number"
              value={form.price}
              onChange={(e) => handleChange('price', Number(e.target.value))}
              min={0}
              step={1}
              required
            />
          </label>
          <label className="form-field">
            <span>Number of tickets</span>
            <input
              type="number"
              value={form.nbTickets}
              onChange={(e) =>
                handleChange('nbTickets', Number(e.target.value))
              }
              min={0}
              step={1}
              required
            />
          </label>
          <label className="form-field">
            <span>Number of participants</span>
            <input
              type="number"
              value={form.nbParticipants}
              onChange={(e) =>
                handleChange('nbParticipants', Number(e.target.value))
              }
              min={0}
              step={1}
              required
            />
          </label>
        </div>

        <div className="form-actions">
          <button className="btn secondary" type="submit" disabled={saving}>
            {saving ? 'Saving…' : 'Add Event'}
          </button>
          <button
            className="btn outline"
            type="button"
            onClick={() => navigate('/events')}
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  )
}

export default AddEvent
