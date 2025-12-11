import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState('Loading...')
  const [timestamp, setTimestamp] = useState('')
  const [error, setError] = useState(null)
  const [user, setUser] = useState(null)
  const [userLoading, setUserLoading] = useState(false)

  useEffect(() => {
    // Fetch data from PHP API - /api/hello
    fetch('/api/hello')
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok')
        }
        return response.json()
      })
      .then(data => {
        setMessage(data.message)
        setTimestamp(data.timestamp)
      })
      .catch(err => {
        setError(err.message)
        setMessage('Failed to fetch from API')
      })
  }, [])

  const fetchUser = () => {
    setUserLoading(true)
    fetch('/api/user')
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok')
        }
        return response.json()
      })
      .then(data => {
        setUser(data.user)
        setUserLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setUserLoading(false)
      })
  }

  return (
    <div className="App">
      <div className="card">
        <h1>PHP + React Starter Template</h1>
        
        <div className="api-response">
          <h2>API Response (/api/hello):</h2>
          <p className="message">{message}</p>
          {timestamp && (
            <p className="timestamp">Timestamp: {timestamp}</p>
          )}
          {error && (
            <p className="error">Error: {error}</p>
          )}
        </div>

        <div className="api-response user-section">
          <h2>User API (/api/user):</h2>
          <button onClick={fetchUser} disabled={userLoading} className="fetch-btn">
            {userLoading ? 'Loading...' : 'Fetch User Data'}
          </button>
          
          {user && (
            <div className="user-data">
              <p><strong>ID:</strong> {user.id}</p>
              <p><strong>Name:</strong> {user.name}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Role:</strong> {user.role}</p>
            </div>
          )}
        </div>

        <div className="info">
          <p>✅ React app is running</p>
          <p>✅ PHP backend is serving the app</p>
          <p>✅ API communication is working</p>
          <p>✅ Multiple API endpoints available</p>
        </div>
      </div>
    </div>
  )
}

export default App

