import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { NavLink } from 'react-router-dom';
import '../style/style.css';
import { Button } from 'react-bootstrap';
//import logo from '../assets/Logo.svg';
//import NavDropdown from 'react-bootstrap/NavDropdown';

function BasicExample() {
  return (
    <Navbar expand="lg" style={{backgroundColor: '#cb3b0f'}} fixed='top'>
      <Container>
        <Navbar.Brand href="/">
            <img src='/home/logoHoodAgent.png' alt='logo' style={{width:'40px'}}/>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-auto">
            <NavLink exact to="/" activeClassname="active" className="nav-link mx-3 fw-bold text-white">Home</NavLink>
            <NavLink exact to="/OurStory" activeClassname="active" className="nav-link mx-3 fw-bold text-white">Our Story</NavLink>
            <NavLink exact to="/Catalog" activeClassname="active" className="nav-link mx-3 fw-bold text-white">Catalog</NavLink>
            <NavLink exact to="/Event" activeClassname="active" className="nav-link mx-3 fw-bold text-white">Event</NavLink>
          </Nav>

        <div className="d-flex align-items-center">
          <Button as={NavLink} to="/admin/login" variant="light" className="ms-3 fw-bold" style={{color:'#cb3b0f'}}>
            Login
          </Button>
          <Button as={NavLink} to="/admin/register" variant="light" className="ms-3 fw-bold" style={{color:'#cb3b0f'}}>
            Register
          </Button>
        </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default BasicExample;