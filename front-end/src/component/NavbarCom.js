import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import logo from '../asset/Logo.svg'
//import NavDropdown from 'react-bootstrap/NavDropdown';

function BasicExample() {
  return (
    <Navbar expand="lg" style={{backgroundColor: '#cb3b0f'}} fixed='top'>
      <Container>
        <Navbar.Brand href="#home">
            <img src={logo} alt='logo' />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav"className="justify-content-center" >
          <Nav>
            <Nav.Link href="/" className="mx-3 fw-bold" style={{color:'white'}}>Our Story</Nav.Link>
            <Nav.Link href="/Catalogue" className="mx-3 fw-bold" style={{color:'white'}}>Catalogue</Nav.Link>
            <Nav.Link href="/Event" className="mx-3 fw-bold" style={{color:'white'}}>Event</Nav.Link>
            <Nav.Link href="/Division" className="mx-3 fw-bold" style={{color:'white'}}>Division</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default BasicExample;