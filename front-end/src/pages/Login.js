import React, { useState } from 'react';
import { Form, Button, Container, Card } from 'react-bootstrap';
import '../style/style.css'; // kalau kamu mau styling tambahan

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Email:', email);
    console.log('Password:', password);
    // di sini nanti bisa ditambah logika autentikasi (misalnya ke API)
  };

  return (
    <Container className="d-flex justify-content-center align-items-center vh-100">
      <Card style={{ width: '25rem', padding: '2rem', boxShadow: '0 0 10px rgba(0,0,0,0.2)' }}>
        <h3 className="text-center mb-4" style={{ color: '#cb3b0f' }}>Login</h3>
        <Form onSubmit={handleSubmit}>
          <Form.Group controlId="formEmail" className="mb-3">
            <Form.Label>Email address</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group controlId="formPassword" className="mb-4">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </Form.Group>

          <Button
            variant="primary"
            type="submit"
            style={{ backgroundColor: '#cb3b0f', border: 'none', width: '100%' }}
          >
            Login
          </Button>
        </Form>
      </Card>
    </Container>
  );
}

export default LoginPage;
