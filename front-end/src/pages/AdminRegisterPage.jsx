import React, { useState, useEffect } from "react";
import { useHistory, Link } from "react-router-dom";
import { useAdminAuth } from "../context/AdminAuthContext";
import { Container, Form, Button, Card, Alert, Spinner } from "react-bootstrap";

const AdminRegisterPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { register, admin } = useAdminAuth();
  const navigate = useHistory();

  useEffect(() => {
    if (admin) {
      navigate.push("/admin/dashboard");
    }
  }, [admin, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!name || !email || !password || !confirmPassword) {
      setError("Semua field harus diisi");
      return;
    }

    if (password.length < 6) {
      setError("Password minimal 6 karakter");
      return;
    }

    if (password !== confirmPassword) {
      setError("Password tidak cocok");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Format email tidak valid");
      return;
    }

    setIsLoading(true);
    const result = await register(name, email, password);
    setIsLoading(false);

    if (result.success) {
      navigate.push("/admin/dashboard");
    } else {
      setError(result.message);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to bottom right, #CB3B0F, #FFAE00)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "60px 20px",
      }}
    >
      <Container style={{ maxWidth: "450px" }}>
        <div className="text-center mb-4 text-white">
          <h1 className="fw-bold mb-2">Admin Panel</h1>
          <p className="mb-0">Daftar sebagai admin Hood Agent</p>
        </div>

        <Card className="shadow-lg rounded-4">
          <Card.Body className="p-4">
            <h2 className="fw-bold text-dark mb-4 text-center">
              Daftar Admin Baru
            </h2>

            {error && (
              <Alert variant="danger" className="text-center">
                {error}
              </Alert>
            )}

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3" controlId="formName">
                <Form.Label>Nama Lengkap</Form.Label>
                <Form.Control
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Masukkan nama lengkap"
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formEmail">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@hoodagent.com"
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formPassword">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimal 6 karakter"
                />
              </Form.Group>

              <Form.Group className="mb-4" controlId="formConfirmPassword">
                <Form.Label>Konfirmasi Password</Form.Label>
                <Form.Control
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Ulangi password"
                />
              </Form.Group>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-100 fw-semibold border-0"
                style={{
                  backgroundColor: "#CB3B0F",
                }}
                onMouseOver={(e) => (e.target.style.backgroundColor = "#FFAE00")}
                onMouseOut={(e) => (e.target.style.backgroundColor = "#CB3B0F")}
              >
                {isLoading ? (
                  <>
                    <Spinner
                      animation="border"
                      size="sm"
                      className="me-2"
                    />
                    Loading...
                  </>
                ) : (
                  "Daftar"
                )}
              </Button>
            </Form>

            <div className="text-center mt-4">
              <p className="text-secondary mb-0">
                Sudah punya akun?{" "}
                <Link to="/admin/login" className="fw-semibold text-decoration-none" style={{ color: "#CB3B0F" }}>
                  Login
                </Link>
              </p>
            </div>

            <hr className="my-4" />
            <div className="text-center">
              <Link
                to="/"
                className="text-secondary text-decoration-none"
                style={{ transition: "color 0.2s" }}
                onMouseOver={(e) => (e.target.style.color = "#CB3B0F")}
                onMouseOut={(e) => (e.target.style.color = "gray")}
              >
                ← Kembali ke Homepage
              </Link>
            </div>
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
};

export default AdminRegisterPage;
