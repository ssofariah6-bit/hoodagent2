import React, { useState, useEffect } from "react";
import NavbarCom from "../component/NavbarCom";
import Contact from "../component/Contact";
import axios from "axios";
import { Container, Row, Col, Button, Card, Spinner, Form } from "react-bootstrap";

const API_URL = "http://localhost:5000";

const ProductsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [productsData, setProductsData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(`${API_URL}/products`);
        setProductsData(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching products:", error);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const categories = ["All", "Apparel", "Accessories", "Stationery", "Lifestyle"];

  const filteredProducts = productsData.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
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
    <div className="w-100 overflow-hidden">
      <NavbarCom />

      {/* Hero Section */}
      <div
        className="d-flex align-items-center justify-content-center text-center px-3"
        style={{
          minHeight: "50vh",
          background: "linear-gradient(to right, #CB3B0F, #FFAE00)",
        }}
      >
        <div className="pt-5 pb-4" style={{ maxWidth: "800px" }}>
          <h1 className="fw-bold text-white display-4 mb-4">
            Hood Agent Products
          </h1>
          <p className="text-white-50 fs-5 mb-4">
            Exclusive merchandise and collectibles for the Hood Agent community
          </p>

          {/* Search Bar */}
          <div className="mx-auto" style={{ maxWidth: "600px", position: "relative" }}>
            <Form.Control
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="rounded-pill py-3 px-4 shadow"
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
          </div>
        </div>
      </div>

      {/* Products Section */}
      <Container className="py-5">
        {/* Category Filter */}
        <div className="d-flex flex-wrap justify-content-center gap-3 mb-4">
          {categories.map((category) => (
            <Button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-pill fw-semibold px-4 py-2 border-0 ${
                selectedCategory === category
                  ? "bg-danger text-white shadow"
                  : "bg-light text-dark"
              }`}
              style={{
                backgroundColor:
                  selectedCategory === category ? "#CB3B0F" : "#f8f9fa",
              }}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Results Count */}
        {loading ? (
          <div className="text-center py-5">
            <Spinner animation="border" role="status" style={{ color: "#CB3B0F" }} />
            <p className="text-muted mt-3">Loading products...</p>
          </div>
        ) : (
          <>
            <div className="text-center mb-5">
              <p className="text-muted fs-5">
                Showing{" "}
                <span className="fw-bold" style={{ color: "#CB3B0F" }}>
                  {filteredProducts.length}
                </span>{" "}
                product{filteredProducts.length !== 1 ? "s" : ""}
              </p>
            </div>

            {/* Products Grid */}
            <Row className="g-4">
              {filteredProducts.map((product) => (
                <Col key={product.id} xs={12} md={6} lg={3}>
                  <Card
                    className="shadow-sm border-0 h-100"
                    style={{ borderRadius: "20px", transition: "0.3s" }}
                  >
                    <div
                      className="bg-light"
                      style={{
                        height: "250px",
                        overflow: "hidden",
                        position: "relative",
                        borderTopLeftRadius: "20px",
                        borderTopRightRadius: "20px",
                      }}
                    >
                      <Card.Img
                        variant="top"
                        src={product.image}
                        alt={product.name}
                        style={{
                          height: "100%",
                          objectFit: "cover",
                          transition: "transform 0.4s ease",
                        }}
                        className="hover-scale"
                      />
                      {product.stock < 20 && (
                        <span
                          className="position-absolute top-0 end-0 m-2 px-2 py-1 rounded-pill fw-bold text-white"
                          style={{ backgroundColor: "#dc3545", fontSize: "0.75rem" }}
                        >
                          Limited Stock
                        </span>
                      )}
                    </div>

                    <Card.Body>
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <Card.Title
                          className="fw-bold text-dark"
                          style={{ fontSize: "1.1rem" }}
                        >
                          {product.name}
                        </Card.Title>
                        <span
                          className="px-2 py-1 rounded text-danger bg-warning bg-opacity-10 fw-semibold"
                          style={{ fontSize: "0.75rem" }}
                        >
                          {product.category}
                        </span>
                      </div>

                      <Card.Text className="text-muted mb-3" style={{ fontSize: "0.9rem" }}>
                        {product.description}
                      </Card.Text>

                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <span
                          className="fw-bold"
                          style={{ color: "#CB3B0F", fontSize: "1.3rem" }}
                        >
                          {formatPrice(product.price)}
                        </span>
                        <small className="text-muted">
                          Stock: <span className="fw-semibold">{product.stock}</span>
                        </small>
                      </div>

                      <Button
                        className="w-100 fw-semibold border-0 py-2"
                        style={{
                          backgroundColor: "#CB3B0F",
                          transition: "0.3s",
                        }}
                        onMouseOver={(e) => (e.target.style.background = "#FFAE00")}
                        onMouseOut={(e) => (e.target.style.background = "#CB3B0F")}
                      >
                        🛒 Add to Cart
                      </Button>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>

            {/* Empty State */}
            {filteredProducts.length === 0 && (
              <div className="text-center py-5">
                <p className="text-secondary fs-1 mb-2">😕</p>
                <p className="text-muted fs-5 mb-1">No products found</p>
                <p className="text-secondary">
                  Try adjusting your search or filter criteria
                </p>
              </div>
            )}

            {/* CTA Section */}
            <div
              className="text-center rounded-4 mt-5 p-5 text-white shadow-lg"
              style={{
                background: "linear-gradient(to right, #CB3B0F, #FFAE00)",
              }}
            >
              <h3 className="fw-bold fs-2 mb-3">Need Bulk Orders?</h3>
              <p className="text-white-50 mb-4">
                Contact us for special pricing on bulk orders and custom
                merchandise
              </p>
              <div className="d-flex flex-wrap justify-content-center gap-3">
                <Button
                  className="fw-semibold px-4 py-3 border-0"
                  style={{
                    backgroundColor: "#fff",
                    color: "#CB3B0F",
                  }}
                >
                  Contact Sales Team
                </Button>
                <Button
                  variant="outline-light"
                  className="fw-semibold px-4 py-3"
                  href="/"
                >
                  Back to Home
                </Button>
              </div>
            </div>
          </>
        )}
      </Container>

      <Contact />
    </div>
  );
};

export default ProductsPage;
