import type { FormEvent } from 'react'
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import type { EventItem } from '../api/api'
import { editEvent, getEventById } from '../api/api'

type EventForm = Omit<EventItem, 'id'>

const UpdateEvent = () => {
  const { id } = useParams<{ id: string }>()
  const eventId = id ?? ''
  const navigate = useNavigate()

  const [form, setForm] = useState<EventForm | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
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
          const { id: _, ...rest } = data
          setForm(rest)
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

  const handleChange = (
    field: keyof EventForm,
    value: string | number | boolean,
  ) => {
    setForm((prev) => (prev ? { ...prev, [field]: value } : prev))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!form) return
    setSaving(true)
    setError(null)

    try {
      await editEvent(eventId, form)
      navigate('/events')
    } catch (err) {
      console.error(err)
      setError('Unable to update this event right now.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="page">
      <div className="page-head">
        <p className="eyebrow">Update Event</p>
        <h1>Modify {form?.name ?? 'this event'}</h1>
        <p className="lede">
          Update the selected event and send the changes to the JSON server via
          the update endpoint.
        </p>
      </div>

      {loading && <div className="status-card">Loading event…</div>}
      {error && <div className="status-card error">{error}</div>}

      {!loading && !error && form && (
        <form className="form-card" onSubmit={handleSubmit}>
          <label className="form-field">
            <span>Title</span>
            <input
              type="text"
              value={form.name}
              onChange={(e) => handleChange('name', e.target.value)}
              required
            />
          </label>

          <label className="form-field">
            <span>Description</span>
            <textarea
              value={form.description}
              onChange={(e) => handleChange('description', e.target.value)}
              rows={3}
              required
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
              {saving ? 'Saving…' : 'Update'}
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
      )}
    </section>
  )
}

export default UpdateEvent
