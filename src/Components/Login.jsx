import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { auth, GoogleAuthProvider, signInWithPopup } from '../firebase'

function Login({ setIsLoggedIn }) {
  const [username, setUserName] = useState('')
  const [password, setPassword] = useState('')
  const [loggedInUser, setLoggedInUser] = useState(null)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const loggedUser = localStorage.getItem('loggedInUser')
    if (loggedUser) {
      setLoggedInUser(loggedUser)
      setIsLoggedIn(loggedUser)
      // Redirect to homepage after login
    }
  }, [setIsLoggedIn,navigate])

  const handleEvent = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      })
      const data = await response.json()
      if (data.success) {
        setIsLoggedIn(loggedUser)
        setLoggedInUser(username)
        localStorage.setItem('loggedInUser', username)
        navigate('/Login')
      } else {
        setError(data.message || 'Invalid Login')
      }
    } catch (err) {
      setError('Server error')
    }
  }

  const handleLogout = () => {
    setIsLoggedIn('')
    setLoggedInUser(null)
    localStorage.removeItem('loggedInUser')
    navigate('/Login')
  }

  const handleGoogleSignIn = async () => {
    setError('')
    try {
      const provider = new GoogleAuthProvider()
      const result = await signInWithPopup(auth, provider)
      const user = result.user
      setIsLoggedIn(user.displayName)
      setLoggedInUser(user.displayName || user.email)
      localStorage.setItem('loggedInUser', user.displayName || user.email)
      navigate('/Login')
    } catch (err) {
      setError('Google sign-in failed')
    }
  }

  // Logged-in view card matching Signup style
  if (loggedInUser) {
    return (
      <div className="container d-flex justify-content-center align-items-center py-5">
        <div className="card shadow p-5 w-100" style={{ maxWidth: "400px", minHeight: "500px" }}>
          <h3 className="text-center mb-4">Welcome, {loggedInUser}</h3>
          <div className="d-grid">
            <button className="btn btn-primary btn-lg" onClick={handleLogout}>Logout</button>
          </div>
        </div>
      </div>
    )
  }

  // Login form card matching Signup
  return (
    <div className="container d-flex justify-content-center align-items-center py-5">
      <div className="card shadow p-5 w-100" style={{ maxWidth: "400px", minHeight: "500px" }}>
        <h3 className="text-center mb-4">Login</h3>
        <form onSubmit={handleEvent}>
          <div className="form-floating mb-3">
            <input
              type="text"
              className="form-control"
              id="username"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUserName(e.target.value)}
              required
            />
            <label htmlFor="username">Username</label>
          </div>
          <div className="form-floating mb-3">
            <input
              type="password"
              className="form-control"
              id="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <label htmlFor="password">Password</label>
          </div>
          {error && <div className="alert alert-danger">{error}</div>}
          <br />
          {/* Login button */}
          <div className="d-grid mb-3">
            <button type="submit" className="btn btn-primary btn-lg">Login</button>
          </div>
          
          {/* Google Sign-In button */}
          <div className="d-grid mb-3">
            <button className="btn btn-outline-danger btn-lg" onClick={handleGoogleSignIn}>
              Sign in with Google
            </button>
          </div>
        </form>

        <p className="text-center">
          Don’t have an account? <a href="/signup">Sign Up</a>
        </p>
      </div>
    </div>
  )
}

export default Login
