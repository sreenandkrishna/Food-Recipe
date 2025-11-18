import React, { useEffect, useState } from 'react'
import Modal from './Modal'
import InputForm from './InputForm'
import { NavLink } from 'react-router-dom'

function Navbar() {
  const [token, setToken] = useState(localStorage.getItem("token"))
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")))
  const [isOpen, setIsOpen] = useState(false)

  const isLogin = token ? false : true

  // When login modal closes after successful login
  const handleLoginSuccess = () => {
    setToken(localStorage.getItem("token"))
    setUser(JSON.parse(localStorage.getItem("user")))
    setIsOpen(false)
  }

  const checkLogin = () => {
    if (token) {
      // logout
      localStorage.removeItem("token")
      localStorage.removeItem("user")
      setToken(null)
      setUser(null)
    } else {
      setIsOpen(true)
    }
  }

  return (
    <>
      <header>
        <h2>Food Blog</h2>

        <ul>
          <li><NavLink to="/">Home</NavLink></li>

          {/* If not login → open modal, else go to MyRecipe */}
          <li
            onClick={() => isLogin && setIsOpen(true)}
          >
            <NavLink to={isLogin ? "/" : "/myRecipe"}>My Recipe</NavLink>
          </li>

          <li
            onClick={() => isLogin && setIsOpen(true)}
          >
            <NavLink to={isLogin ? "/" : "/favRecipe"}>My Favourites</NavLink>
          </li>

          <li onClick={checkLogin}>
            <p className='login'>
              {isLogin ? "Login" : "Logout"}
              {user?.email ? ` (${user.email})` : ""}
            </p>
          </li>
        </ul>
      </header>

      {isOpen &&
        <Modal onClose={() => setIsOpen(false)}>
          <InputForm onSuccess={handleLoginSuccess} />
        </Modal>
      }
    </>
  )
}

export default Navbar
