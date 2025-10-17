import React, { useState, useEffect } from "react";
import { Container, Row, Col, Card, Button, Badge, Modal, Form, Spinner } from "react-bootstrap";
import axios from "axios";
//import { useHistory } from "react-router-dom";

const API_URL = "http://localhost:3004";

const EventsManagement = () => {
  //const navigation = useHistory();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    date: "",
    time: "",
    location: "",
    category: "",
    description: "",
    status: "upcoming",
  });

  const categories = ["Technology", "Networking", "Workshop", "Startup"];

  // Fetch events
  const fetchEvents = async () => {
    try {
      const response = await axios.get(`${API_URL}/events`);
      setEvents(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching events:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const openModal = (event = null) => {
    if (event) {
      setEditingEvent(event);
      setFormData(event);
    } else {
      setEditingEvent(null);
      setFormData({
        title: "",
        date: "",
        time: "",
        location: "",
        category: "",
        description: "",
        status: "upcoming",
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingEvent(null);
    setFormData({
      title: "",
      date: "",
      time: "",
      location: "",
      category: "",
      description: "",
      status: "upcoming",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingEvent) {
        await axios.put(`${API_URL}/events/${editingEvent.id}`, formData);
      } else {
        await axios.post(`${API_URL}/events`, formData);
      }
      fetchEvents();
      closeModal();
    } catch (error) {
      console.error("Error saving event:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Yakin ingin menghapus event ini?")) {
      try {
        await axios.delete(`${API_URL}/events/${id}`);
        fetchEvents();
      } catch (error) {
        console.error("Error deleting event:", error);
      }
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      Technology: { bg: "primary-subtle", text: "primary" },
      Networking: { bg: "success-subtle", text: "success" },
      Workshop: { bg: "purple-subtle", text: "purple" },
      Startup: { bg: "warning-subtle", text: "warning" },
    };
    return colors[category] || { bg: "secondary-subtle", text: "secondary" };
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" variant="warning" />
      </div>
    );
  }

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-dark">Events Management</h2>
        <Button
          style={{ backgroundColor: "#CB3B0F", border: "none" }}
          onClick={() => openModal()}
        >
          + Add Event
        </Button>
      </div>

      <Row xs={1} md={2} className="g-4">
        {events.map((event) => {
          const color = getCategoryColor(event.category);
          return (
            <Col key={event.id}>
              <Card className="shadow-sm border-0 rounded-4 h-100">
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <Badge
                      bg="light"
                      text={color.text}
                      className="fw-semibold px-3 py-2 text-capitalize"
                      style={{
                        backgroundColor: `var(--bs-${color.bg})`,
                        color: `var(--bs-${color.text})`,
                      }}
                    >
                      {event.category}
                    </Badge>
                    <Badge
                      bg="warning"
                      text="dark"
                      className="text-uppercase"
                    >
                      {event.status}
                    </Badge>
                  </div>

                  <Card.Title className="fw-bold fs-4 mb-3">
                    {event.title}
                  </Card.Title>

                  <Card.Text className="text-secondary mb-3">
                    {event.description}
                  </Card.Text>

                  <div className="mb-3 small text-muted">
                    <div className="mb-1">
                      <span role="img" aria-label="date" className="me-2">
                        📅
                      </span>
                      {event.date}
                    </div>
                    <div className="mb-1">
                      <span role="img" aria-label="time" className="me-2">
                        🕐
                      </span>
                      {event.time}
                    </div>
                    <div>
                      <span role="img" aria-label="location" className="me-2">
                        📍
                      </span>
                      {event.location}
                    </div>
                  </div>

                  <div className="d-flex gap-2">
                    <Button variant="primary" onClick={() => openModal(event)}>
                      Edit
                    </Button>
                    <Button variant="danger" onClick={() => handleDelete(event.id)}>
                      Delete
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>

      {/* Modal */}
      <Modal show={isModalOpen} onHide={closeModal} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>
            {editingEvent ? "Edit Event" : "Add New Event"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Event Title</Form.Label>
              <Form.Control
                type="text"
                required
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
              />
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Date</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="15 March 2025"
                    required
                    value={formData.date}
                    onChange={(e) =>
                      setFormData({ ...formData, date: e.target.value })
                    }
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Time</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="09:00 - 17:00 WIB"
                    required
                    value={formData.time}
                    onChange={(e) =>
                      setFormData({ ...formData, time: e.target.value })
                    }
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Location</Form.Label>
              <Form.Control
                type="text"
                required
                value={formData.location}
                onChange={(e) =>
                  setFormData({ ...formData, location: e.target.value })
                }
              />
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Category</Form.Label>
                  <Form.Control
                    as="select"
                    required
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                  >
                    <option value="">Select Category</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </Form.Control>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Status</Form.Label>
                  <Form.Control
                    as="select"
                    required
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value })
                    }
                  >
                    <option value="upcoming">Upcoming</option>
                    <option value="ongoing">Ongoing</option>
                    <option value="completed">Completed</option>
                  </Form.Control>
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                required
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
              />
            </Form.Group>

            <div className="d-flex gap-2">
              <Button
                type="submit"
                style={{ backgroundColor: "#CB3B0F", border: "none", flex: 1 }}
              >
                {editingEvent ? "Update Event" : "Add Event"}
              </Button>
              <Button variant="secondary" onClick={closeModal} style={{ flex: 1 }}>
                Cancel
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default EventsManagement;
