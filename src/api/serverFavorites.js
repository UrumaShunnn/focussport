import { api } from '../lib/apiClient'

export const serverFavorites = {
  getAll: ()        => api.get('/api/me/favorites'),
  add:    (quoteId) => api.post('/api/me/favorites', { quoteId }),
  remove: (quoteId) => api.delete(`/api/me/favorites/${quoteId}`),
}
