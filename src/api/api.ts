import axios from 'axios'

export interface EventItem {
  id?: EventId
  name: string
  description: string
  img: string
  price: number
  nbTickets: number
  nbParticipants: number
  like: boolean
}

export type EventId = string | number

const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const getAllEvents = async (): Promise<EventItem[]> => {
  const response = await apiClient.get<EventItem[]>('/events')
  return response.data
}

export const getEventById = async (
  id: EventId,
): Promise<EventItem | null> => {
  const response = await apiClient.get<EventItem | undefined>(`/events/${id}`)
  return response.data ?? null
}

export const addEvent = async (event: Omit<EventItem, 'id'>) => {
  const response = await apiClient.post<EventItem>('/events', event)
  return response.data
}

export const editEvent = async (id: EventId, event: Partial<EventItem>) => {
  const response = await apiClient.put<EventItem>(`/events/${id}`, event)
  return response.data
}

export const deleteEvent = async (id: EventId) => {
  await apiClient.delete(`/events/${id}`)
}

export const toggleEventLike = async (
  event: EventItem,
): Promise<EventItem | null> => {
  if (!event.id) return null
  const updated = { ...event, like: !event.like }
  return editEvent(event.id, updated)
}
