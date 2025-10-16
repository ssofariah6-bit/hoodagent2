import React, { useState } from "react";
import { useHistory, useLocation, NavLink, Route, Switch } from "react-router-dom";
import { useAdminAuth } from "../../context/AdminAuthContext";
import { Container, Row, Col, Button, Nav } from "react-bootstrap";

const AdminDashboard = () => {
  const { admin, logout } = useAdminAuth();
  const navigate = useHistory();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const handleLogout = () => {
    logout();
    navigate.push("/admin/login");
  };

  const menuItems = [
    { path: "/admin/dashboard/products", icon: "🛍️", label: "Products" },
    { path: "/admin/dashboard/projects", icon: "📁", label: "Catalog (Projects)" },
    { path: "/admin/dashboard/events", icon: "📅", label: "Events" },
    { path: "/admin/dashboard/divisi", icon: "👥", label: "Divisi" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f3f4f6" }}>
      <Row noGutters>
        {/* Sidebar */}
        <Col
          xs={isSidebarOpen ? 3 : 1}
          md={isSidebarOpen ? 2 : 1}
          className="text-white d-flex flex-column"
          style={{
            backgroundColor: "#111827",
            transition: "width 0.3s ease",
            minHeight: "100vh",
          }}
        >
          {/* Header */}
          <div
            className="d-flex justify-content-between align-items-center border-bottom border-secondary p-3"
          >
            {isSidebarOpen && (
              <h5 className="m-0 fw-bold" style={{ color: "#FFAE00" }}>
                Admin Panel
              </h5>
            )}
            <Button
              variant="link"
              className="text-secondary p-0"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            >
              {isSidebarOpen ? "←" : "→"}
            </Button>
          </div>

          {/* Admin Info */}
          <div className="border-bottom border-secondary p-3 d-flex align-items-center">
            <div
              className="rounded-circle d-flex align-items-center justify-content-center fw-bold"
              style={{
                width: 40,
                height: 40,
                backgroundColor: "#CB3B0F",
              }}
            >
              {admin?.name?.charAt(0).toUpperCase()}
            </div>
            {isSidebarOpen && (
              <div className="ms-2">
                <p className="mb-0 fw-semibold" style={{ fontSize: 13 }}>
                  {admin?.name}
                </p>
                <p className="mb-0 text-secondary" style={{ fontSize: 11 }}>
                  {admin?.email}
                </p>
              </div>
            )}
          </div>

          {/* Navigation */}
          <Nav className="flex-column flex-grow-1 p-2">
            {menuItems.map((item) => (
              <Nav.Item key={item.path}>
                <NavLink
                  exact
                  to={item.path}
                  className={`d-flex align-items-center rounded px-3 py-2 mb-1 text-decoration-none ${
                    isActive(item.path)
                      ? "bg-danger text-white"
                      : "text-secondary"
                  }`}
                  activeClassName="bg-danger text-white"
                  style={{
                    transition: "all 0.2s",
                    backgroundColor: isActive(item.path)
                      ? "#CB3B0F"
                      : "transparent",
                  }}
                >
                  <span style={{ fontSize: 20 }}>{item.icon}</span>
                  {isSidebarOpen && (
                    <span className="ms-2 fw-medium">{item.label}</span>
                  )}
                </NavLink>
              </Nav.Item>
            ))}
          </Nav>

          {/* Footer buttons */}
          <div className="border-top border-secondary p-2 mt-auto">
            <NavLink
              exact
              to="/"
              className="d-flex align-items-center rounded px-3 py-2 text-decoration-none text-secondary mb-2"
              activeClassName="text-white bg-dark"
              style={{ transition: "all 0.2s" }}
            >
              <span style={{ fontSize: 20 }}>🏠</span>
              {isSidebarOpen && <span className="ms-2">Homepage</span>}
            </NavLink>

            <Button
              variant="link"
              onClick={handleLogout}
              className="d-flex align-items-center w-100 px-3 py-2 text-decoration-none text-secondary"
              style={{ transition: "all 0.2s" }}
              onMouseOver={(e) =>
                (e.currentTarget.style.background = "#dc3545")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.background = "transparent")
              }
            >
              <span style={{ fontSize: 20 }}>🚪</span>
              {isSidebarOpen && (
                <span className="ms-2 text-white">Logout</span>
              )}
            </Button>
          </div>
        </Col>

        {/* Main content */}
        <Col className="bg-white">
          {/* Top bar */}
          <div className="border-bottom shadow-sm p-3 d-flex justify-content-between align-items-center">
            <h4 className="fw-bold m-0 text-dark">Dashboard Management</h4>
            <span className="text-muted small">
              Welcome, <strong>{admin?.name}</strong>
            </span>
          </div>

          {/* Content Area */}
          <Container fluid className="p-4">
            <Switch>
              {/* Ganti komponen di sini sesuai kebutuhan */}
              <Route path="/admin/dashboard/products">
                <h5>Products Page</h5>
              </Route>
              <Route path="/admin/dashboard/projects">
                <h5>Catalog (Projects) Page</h5>
              </Route>
              <Route path="/admin/dashboard/events">
                <h5>Events Page</h5>
              </Route>
              <Route path="/admin/dashboard/divisi">
                <h5>Divisi Page</h5>
              </Route>
            </Switch>
          </Container>
        </Col>
      </Row>
    </div>
  );
};

export default AdminDashboard;
