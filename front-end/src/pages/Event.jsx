import React, { useState, useEffect } from "react";
import axios from "axios";
import { Container, Row, Col, Card, Button, Spinner, Form, Badge } from "react-bootstrap";

const API_URL = "http://localhost:3004";

const Catalog = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [eventsData, setEventsData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await axios.get(`${API_URL}/events`);
        setEventsData(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching events:", error);
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const categories = ["All", "T-shirt", "Poloshirt", "Longsleeve", "Jersey", "Bomber", "Hoodie", "Aksesoris"];

  const filteredEvents = eventsData.filter((event) => {
    const matchesCategory =
      selectedCategory === "All" || event.category === selectedCategory;
    const matchesSearch =
      event.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const formatPrice = (price) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div style={{ width: "100%", overflow: "hidden" }}>

      {/* Hero Section */}
      <div
        className="d-flex align-items-center justify-content-center text-center px-3"
        style={{
          minHeight: "60vh",
          background: "linear-gradient(to right, #CB3B0F, #FFAE00)",
        }}
      >
        <div className="pt-5 pb-4" style={{ maxWidth: "800px" }}>
          <h1 className="display-4 fw-bold text-white mb-3">
            Hood Agent Event Products
          </h1>
          <p className="fs-5 text-white-50 mb-4">
            Exclusive merchandise and collectibles for the Hood Agent community
          </p>

          {/* Search Bar */}
          <Container style={{ maxWidth: "600px" }}>
            <Form className="position-relative">
              <Form.Control
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="py-3 rounded-pill shadow"
              />
              <span
                style={{
                  position: "absolute",
                  right: "20px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  fontSize: "1.5rem",
                }}
              >
                🔍
              </span>
            </Form>
          </Container>
        </div>
      </div>

      {/* Products Section */}
      <Container className="py-5">
        {/* Category Filter */}
        <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
          {categories.map((category) => (
            <Button
              key={category}
              variant={
                selectedCategory === category ? "warning" : "outline-secondary"
              }
              onClick={() => setSelectedCategory(category)}
              style={{
                backgroundColor:
                  selectedCategory === category ? "#CB3B0F" : "#f8f9fa",
                color: selectedCategory === category ? "#fff" : "#333",
                borderRadius: "50px",
                padding: "10px 25px",
                fontWeight: "600",
                border: "none",
                transition: "all 0.3s ease",
              }}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Loading Spinner */}
        {loading ? (
          <div className="text-center py-5">
            <Spinner animation="border" variant="warning" className="mb-3" />
            <p className="text-muted">Loading products...</p>
          </div>
        ) : (
          <>
            {/* Results Count */}
            <div className="text-center mb-4">
              <p className="text-muted fs-5">
                Showing{" "}
                <span className="fw-bold text-warning">
                  {filteredEvents.length}
                </span>{" "}
                product{filteredEvents.length !== 1 ? "s" : ""}
              </p>
            </div>

            {/* Products Grid */}
            <Row className="g-4">
              {filteredEvents.map((event) => (
                <Col key={event.id} md={6} lg={3}>
                  <Card
                    className="h-100 shadow-sm border-0"
                    style={{
                      borderRadius: "20px",
                      transition: "all 0.3s ease",
                    }}
                  >
                    <div
                      className="position-relative"
                      style={{
                        overflow: "hidden",
                        borderTopLeftRadius: "20px",
                        borderTopRightRadius: "20px",
                        height: "250px",
                        backgroundColor: "#f5f5f5",
                      }}
                    >
                      <Card.Img
                        variant="top"
                        src={event.image}
                        alt={event.name}
                        style={{
                          objectFit: "cover",
                          width: "100%",
                          height: "100%",
                          transition: "transform 0.4s ease",
                        }}
                        className="hover-zoom"
                      />
                      {event.stock < 20 && (
                        <Badge
                          bg="danger"
                          className="position-absolute top-0 end-0 m-3"
                          style={{ borderRadius: "50px" }}
                        >
                          Limited Stock
                        </Badge>
                      )}
                    </div>
                    <Card.Body className="p-4">
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <Card.Title className="fw-bold text-dark">
                          {event.name}
                        </Card.Title>
                        <Badge bg="warning" text="dark">
                          {event.category}
                        </Badge>
                      </div>
                      <Card.Text className="text-muted small mb-3">
                        {event.description}
                      </Card.Text>

                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <p
                          className="fw-bold mb-0"
                          style={{ color: "#CB3B0F", fontSize: "1.25rem" }}
                        >
                          {formatPrice(event.price)}
                        </p>
                        <p className="text-secondary small mb-0">
                          Stock:{" "}
                          <span className="fw-semibold">{event.stock}</span>
                        </p>
                      </div>

                      <Button
                        className="w-100 fw-semibold"
                        style={{
                          backgroundColor: "#CB3B0F",
                          border: "none",
                          borderRadius: "10px",
                          padding: "10px 0",
                        }}
                      >
                        🛒 Add to Cart
                      </Button>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>

            {/* Empty State */}
            {filteredEvents.length === 0 && (
              <div className="text-center py-5">
                <div className="fs-1 mb-3">😕</div>
                <p className="text-muted fs-5">No products found</p>
                <p className="text-secondary">
                  Try adjusting your search or filter criteria
                </p>
              </div>
            )}

            {/* CTA Section */}
            <div
                          className="text-center mt-5 p-5 shadow rounded-4"
                          style={{
                            background: "linear-gradient(to right, #CB3B0F, #FFAE00)",
                            color: "#fff",
                          }}
                        >
                          <h3 className="fw-bold mb-3">Need More Information?</h3>
                          <p className="text-white-50 mb-4">
                            Contact us for more information and consultation
                          </p>
                          <div className="d-flex flex-wrap justify-content-center gap-3">
                            <Button
                              variant="light"
                              href="http://wa.me/message/IONCXXUB3M4DF1"
                              style={{
                                color: "#CB3B0F",
                                fontWeight: "600",
                                borderRadius: "10px",
                              }}
                            >
                              Contact Sales Team
                            </Button>
                            <Button
                              variant="outline-light"
                              href="/"
                              style={{
                                fontWeight: "600",
                                borderRadius: "10px",
                              }}
                            >
                              Back to Home
                            </Button>
                          </div>
                        </div>
          </>
        )}
      </Container>

    </div>
  );
};

export default Catalog;



// import React from 'react';
// import { Container, Row, Col, Card } from 'react-bootstrap';
// import { Slider } from '../component';
// import { Carousel } from 'react-bootstrap';

// export default function Event() {
//     return(
//         <>
//         <Slider />

//         <Container className='my-4'>
//                 <Row className='g-5 justify-content-center'>
//                     <h2 style={{textAlign:'center', fontWeight:'bold'}}>RAGASATRIA</h2>
//                     {[
//                         {nama: 'Nagendra Gajasora', gambar: '/home/produk1.png', harga: 'Rp. 130.000'},
//                         {nama: 'Nagendra Gajasora', gambar: '/home/produk2.png', harga: 'Rp. 120.000'},
//                         {nama: 'Nagendra Gajasora', gambar: '/home/produk3.png', harga: 'Rp. 145.000'},
//                         {nama: 'Nagendra Gajasora', gambar: '/home/produk4.png', harga: 'Rp. 135.000'},
//                         {nama: 'Nagendra Gajasora', gambar: '/home/produk4.png', harga: 'Rp. 165.000'}
//                     ].map((item, index) => (
//                         <Col key={index} md={2} sm={6}>
//                             <Card className='shadow text-center-border-0' style={{backgroundColor: 'white'}}>
//                                 <Card.Img variant='top' src={item.gambar} />
//                                 <Card.Body>
//                                     <Card.Title style={{color:'black', fontSize:16}}>{item.nama}</Card.Title>
//                                     <Card.Title style={{color:'black', fontSize:16}}>{item.harga}</Card.Title>
//                                 </Card.Body>
//                             </Card>
//                         </Col>
//                     ))}
//                 </Row>
//             </Container>

//             <Container style={{textAlign:'center', fontWeight:'bold', marginBottom:'20px'}}>
//                 <h2>Testimoni</h2>
//                 <Carousel fade style={{ width: "80%", margin: "0 auto" }}>
//                             <Carousel.Item interval={3000}>
//                                 <img className='d-block w-100' style={{height: 400}} src='/home/logo1.png' alt='logo'></img>
//                             </Carousel.Item>
//                             <Carousel.Item interval={3000}>
//                                 <img className='d-block w-100' style={{height: 400}} src='/home/logo2.png' alt='logo'></img>
//                             </Carousel.Item>
//                             <Carousel.Item interval={3000}>
//                                 <img className='d-block w-100' style={{height: 400}} src='/home/logo3.png' alt='logo'></img>
//                             </Carousel.Item>
//                 </Carousel>
//             </Container>
//         </>
//     )
// }