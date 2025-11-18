import React, { useState } from 'react'
import axios from 'axios'

function InputForm({ onSuccess }) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isSignUp, setSignUp] = useState(false)
  const [error, setErr] = useState("")

  const handleOnSubmit = async (e) => {
    e.preventDefault()

    let endpoint = isSignUp ? "signUp" : "login"

    try {
      const res = await axios.post(`http://localhost:5000/${endpoint}`, {
        email,
        password
      })

      // Save login details
      localStorage.setItem("token", res.data.token)
      localStorage.setItem("user", JSON.stringify(res.data.user))

      // Notify Navbar → re-render immediately
      if (onSuccess) onSuccess()

    } catch (err) {
      setErr(err.response?.data?.error || "Something went wrong")
    }
  }

  return (
    <div>
      <form className="form" onSubmit={handleOnSubmit}>
        <div className="form-control">
          <label>Email</label>
          <input
            type="email"
            className='input'
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-control">
          <label>Password</label>
          <input
            type="password"
            className='input'
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit">
          {isSignUp ? "Sign up" : "Login"}
        </button>

        <br /><br />

        {error !== "" && <h6 className='error'>{error}</h6>}

        <p onClick={() => setSignUp(prev => !prev)}>
          {isSignUp ? "Already have an account" : "Create new account"}
        </p>
      </form>
    </div>
  )
}

export default InputForm
