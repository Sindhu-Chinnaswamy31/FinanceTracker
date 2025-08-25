import React from 'react'
import { Routes, Route, Navigate, Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { AppBar, Toolbar, Typography, Button, Container } from '@mui/material'

import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Transactions from './pages/Transactions.jsx'
import { logout } from './store/authSlice.js'

const PrivateRoute = ({ children }) => {
  const token = useSelector(s => s.auth.token)
  return token ? children : <Navigate to="/login" replace />
}

export default function App() {
  const user = useSelector(s => s.auth.user)
  const dispatch = useDispatch()

  return (
    <>
      <AppBar position="static">
        <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography
            variant="h6"
            component={Link}
            to="/"
            style={{ color: 'inherit', textDecoration: 'none' }}
          >
            💸 Finance Tracker
          </Typography>
          <div>
            {user && (
              <Typography variant="body2" sx={{ mr: 2, display: 'inline-block' }}>
                Hi, {user.name}
              </Typography>
            )}
            {user && (
              <Button component={Link} to="/" color="inherit">
                Dashboard
              </Button>
            )}
            {user && (
              <Button component={Link} to="/transactions" color="inherit">
                Transactions
              </Button>
            )}
            {!user ? (
              <Button component={Link} to="/login" color="inherit">
                Login
              </Button>
            ) : (
              <Button onClick={() => dispatch(logout())} color="inherit">
                Logout
              </Button>
            )}
          </div>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 4 }}>
        <Routes>
          <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/transactions" element={<PrivateRoute><Transactions /></PrivateRoute>} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </Container>
    </>
  )
}
