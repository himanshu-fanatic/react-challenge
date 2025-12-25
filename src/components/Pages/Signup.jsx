import { Link } from 'react-router-dom'
import AuthLayout from '../AuthLayout'

const Signup = () => {
  return (
    <AuthLayout title="Create account" subtitle="Sign up to get started">
      <form className="auth-form">
        <input type="text" placeholder="Full Name" />
        <input type="email" placeholder="Email" />
        <input type="text" placeholder="Phone Number" />
        <input type="password" placeholder="Password" />

        <button>Sign Up</button>

        <p className="switch">
          Already have an account? <Link to="/">Sign in</Link>
        </p>
      </form>
    </AuthLayout>
  )
}

export default Signup
