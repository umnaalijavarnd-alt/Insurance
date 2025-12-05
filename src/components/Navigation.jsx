import React from "react"
import { Link, useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { logout } from "../redux/slices/authSlice"
import { Navbar, Nav, Container, Button } from "react-bootstrap"

function Navigation() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user } = useSelector((state) => state.auth)

  const handleLogout = () => {
    dispatch(logout())
    navigate("/")
  }

  return (
    <Navbar expand="lg" className="navbar-custom sticky-top">
      <Container>
        <Navbar.Brand as={Link} to="/">
          🛡️ InsureHub
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/search" className="text-white">
              Search Policies
            </Nav.Link>
            {user && (
              <>
                <Nav.Link as={Link} to="/dashboard" className="text-white">
                  Dashboard
                </Nav.Link>
                <Nav.Link as={Link} to="/my-policies" className="text-white">
                  My Policies
                </Nav.Link>
                <Nav.Link as={Link} to="/claims" className="text-white">
                  Claims
                </Nav.Link>
                <Nav.Link as={Link} to="/profile" className="text-white">
                  Profile
                </Nav.Link>
                <Button variant="outline-light" size="sm" className="ms-2" onClick={handleLogout}>
                  Logout
                </Button>
              </>
            )}
            {!user && (
              <>
                <Nav.Link as={Link} to="/login" className="text-white">
                  Login
                </Nav.Link>
                <Button as={Link} to="/register" variant="light" size="sm" className="ms-2">
                  Sign Up
                </Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Navigation
