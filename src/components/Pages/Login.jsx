import { Link } from 'react-router-dom'
import { useState } from 'react'
import AuthLayout from '../AuthLayout'

const Login = ({ setLoggedIn }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simple validation - in real app, check against backend
    if (email && password) {
      setLoggedIn(true)
    }
  }

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to continue">
      <form className="auth-form" onSubmit={handleSubmit}>
        <input 
          type="email" 
          placeholder="Email" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="row">
          <label>
            <input type="checkbox" /> Remember me
          </label>
          <span className="link">Forgot password?</span>
        </div>

        <button type="submit">Sign In</button>

        <p className="switch">
          Don’t have an account? <Link to="/signup">Sign up</Link>
        </p>
      </form>
    </AuthLayout>
  )
}

export default Login
