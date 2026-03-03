import axios from 'axios'

const API_BASE_URL = 'http://localhost:5000/api'

export const analyzeCode = async (code, language) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/analyze`, {
      code,
      language
    })
    return response.data
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.error || 'Server error')
    } else if (error.request) {
      throw new Error('Cannot connect to server. Make sure backend is running on port 5000')
    } else {
      throw new Error('Request failed')
    }
  }
}
