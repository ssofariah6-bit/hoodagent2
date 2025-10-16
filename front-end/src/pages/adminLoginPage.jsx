import React, { useState, useEffect } from "react";
import { useHistory, Link } from "react-router-dom";
import { useAdminAuth } from "../context/AdminAuthContext";
import { Container, Card, Form, Button, Alert } from "react-bootstrap";

const AdminLoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { login, admin } = useAdminAuth();
  const navigate = useHistory();

  // redirect if already logged in
  useEffect(() => {
    if (admin) {
      navigate.push("/admin/dashboard");
    }
  }, [admin, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Email dan password harus diisi!");
      return;
    }

    setIsLoading(true);
    const result = await login(email, password);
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
        background: "linear-gradient(to bottom right, #cb3b0f, #ffae00)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "3rem 1rem",
      }}
    >
      <Container style={{ maxWidth: "420px" }}>
        {/* Header */}
        <div className="text-center mb-4">
          <h1
            className="fw-bold text-white mb-2"
            style={{ fontSize: "2.5rem", paddingTop: "15px"}}
          >
            Admin Panel
          </h1>
          <p className="text-white-50">
            Login untuk mengatur konten Hood Agent
          </p>
        </div>

        {/* Login Form */}
        <Card className="shadow-lg rounded-4">
          <Card.Body className="p-4">
            <h2 className="fw-bold text-dark mb-4">Login</h2>

            {error && (
              <Alert variant="danger" className="rounded-3">
                {error}
              </Alert>
            )}

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold">Email</Form.Label>
                <Form.Control
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@hoodagent.com"
                  required
                />
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label className="fw-semibold">Password</Form.Label>
                <Form.Control
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password"
                  required
                />
              </Form.Group>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-100 fw-semibold text-white border-0"
                style={{
                  backgroundColor: "#cb3b0f",
                  transition: "0.3s",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.backgroundColor = "#ffae00")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.backgroundColor = "#cb3b0f")
                }
              >
                {isLoading ? "Loading..." : "Login"}
              </Button>
            </Form>

            <div className="text-center mt-4">
              <p className="text-muted mb-0">
                Belum punya akun?{" "}
                <Link
                  to="/admin/register"
                  className="fw-semibold text-decoration-none"
                  style={{ color: "#cb3b0f" }}
                >
                  Daftar Admin
                </Link>
              </p>
            </div>

            <div className="text-center mt-4 pt-3 border-top">
              <Link
                to="/"
                className="text-muted text-decoration-none"
                style={{ transition: "0.3s" }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.color = "#cb3b0f")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.color = "#6c757d")
                }
              >
                ← Kembali ke Homepage
              </Link>
            </div>
          </Card.Body>
        </Card>

        {/* Info Box */}
        <Card
          className="mt-4 rounded-4 text-white border-0"
          style={{
            backgroundColor: "rgba(255,255,255,0.15)",
            backdropFilter: "blur(5px)",
          }}
        >
          <Card.Body className="p-3">
            <p className="fw-semibold mb-1">Default Admin:</p>
            <p className="mb-0">Email: admin@hoodagent.com</p>
            <p>Password: admin123</p>
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
};

export default AdminLoginPage;
