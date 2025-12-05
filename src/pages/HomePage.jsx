
import { useNavigate } from "react-router-dom"
import { Container, Row, Col, Card, Button } from "react-bootstrap"
import { useSelector, useDispatch } from "react-redux"
import { setFilter } from "../redux/slices/policySlice"

function HomePage() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { policies } = useSelector((state) => state.policy)

  const featuredPolicies = policies.slice(0, 3)

  const categories = [...new Set(policies.map((p) => p.category))]

  const handleCategoryClick = (category) => {
    dispatch(setFilter({ category }))
    navigate("/search")
  }

  const handlePolicyClick = (id) => {
    navigate(`/policy/${id}`)
  }

  return (
    <>
      <section className="hero-section">
        <Container>
          <Row>
            <Col lg={8} className="mx-auto">
              <h1 className="display-4 fw-bold mb-4">Your Trusted Insurance Partner</h1>
              <p className="lead mb-4">
                Compare and purchase the perfect insurance policy for your needs. Transparent pricing, comprehensive
                coverage, and exceptional service.
              </p>
              <Button size="lg" className="btn-light text-primary fw-bold" onClick={() => navigate("/search")}>
                Explore Policies
              </Button>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="py-5 bg-white">
        <Container>
          <h2 className="section-title">Insurance Categories</h2>
          <Row className="g-4">
            {categories.map((category) => (
              <Col key={category} md={6} lg={3}>
                <Card
                  className="text-center cursor-pointer h-100"
                  onClick={() => handleCategoryClick(category)}
                  style={{ cursor: "pointer" }}
                >
                  <Card.Body>
                    <div className="mb-3" style={{ fontSize: "2.5rem" }}>
                      {category === "Health" && "🏥"}
                      {category === "Auto" && "🚗"}
                      {category === "Home" && "🏠"}
                      {category === "Life" && "💼"}
                    </div>
                    <h5 className="text-primary">{category} Insurance</h5>
                    <p className="text-muted small">
                      {category === "Health" && "Comprehensive health coverage options"}
                      {category === "Auto" && "Protection for you and your vehicle"}
                      {category === "Home" && "Safeguard your property and belongings"}
                      {category === "Life" && "Financial security for your family"}
                    </p>
                    <Button variant="outline-primary" size="sm" className="mt-2">
                      Browse
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          <h2 className="section-title">Featured Policies</h2>
          <Row className="g-4">
            {featuredPolicies.map((policy) => (
              <Col key={policy.id} md={6} lg={4}>
                <Card className="policy-card h-100 shadow-sm">
                  <Card.Body>
                    <h5 className="text-primary mb-2">{policy.name}</h5>
                    <p className="text-muted small mb-3">{policy.description}</p>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <div>
                        <p className="mb-0 text-muted small">Starting from</p>
                        <p className="mb-0 fw-bold" style={{ fontSize: "1.5rem", color: "var(--primary-color)" }}>
                          ${policy.price}
                          <span className="small text-muted">/month</span>
                        </p>
                      </div>
                      <div className="text-end">
                        <p className="mb-0 text-muted small">Coverage</p>
                        <p className="mb-0 fw-bold">{policy.coverage}</p>
                      </div>
                    </div>
                    <ul className="small mb-3" style={{ paddingLeft: "1.5rem" }}>
                      {policy.benefits.slice(0, 2).map((benefit, idx) => (
                        <li key={idx}>{benefit}</li>
                      ))}
                    </ul>
                    <Button className="w-100 btn-primary" onClick={() => handlePolicyClick(policy.id)}>
                      View Details
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="py-5 bg-light">
        <Container>
          <h2 className="section-title">Why Choose InsureHub?</h2>
          <Row className="g-4">
            <Col md={6} lg={3}>
              <Card className="text-center border-0 bg-light">
                <Card.Body>
                  <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>🔒</div>
                  <h5>Secure & Safe</h5>
                  <p className="text-muted">Bank-level security for all your personal information</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6} lg={3}>
              <Card className="text-center border-0 bg-light">
                <Card.Body>
                  <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>⚡</div>
                  <h5>Quick Process</h5>
                  <p className="text-muted">Get insured in minutes with our streamlined system</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6} lg={3}>
              <Card className="text-center border-0 bg-light">
                <Card.Body>
                  <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>💰</div>
                  <h5>Best Prices</h5>
                  <p className="text-muted">Competitive rates and transparent pricing</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6} lg={3}>
              <Card className="text-center border-0 bg-light">
                <Card.Body>
                  <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>📞</div>
                  <h5>24/7 Support</h5>
                  <p className="text-muted">Dedicated customer service anytime you need help</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      <footer className="footer-custom">
        <Container>
          <Row className="g-4 mb-4">
            <Col md={3}>
              <h6 className="fw-bold">About InsureHub</h6>
              <ul className="list-unstyled small">
                <li>
                  <a href="#" className="text-white-50">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white-50">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white-50">
                    Blog
                  </a>
                </li>
              </ul>
            </Col>
            <Col md={3}>
              <h6 className="fw-bold">Support</h6>
              <ul className="list-unstyled small">
                <li>
                  <a href="#" className="text-white-50">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white-50">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white-50">
                    Claims
                  </a>
                </li>
              </ul>
            </Col>
            <Col md={3}>
              <h6 className="fw-bold">Legal</h6>
              <ul className="list-unstyled small">
                <li>
                  <a href="#" className="text-white-50">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white-50">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </Col>
            <Col md={3}>
              <h6 className="fw-bold">Follow Us</h6>
              <ul className="list-unstyled small">
                <li>
                  <a href="#" className="text-white-50">
                    Facebook
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white-50">
                    Twitter
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white-50">
                    LinkedIn
                  </a>
                </li>
              </ul>
            </Col>
          </Row>
          <hr className="border-white-50" />
          <Row>
            <Col className="text-center">
              <p className="small mb-0">&copy; 2025 InsureHub. All rights reserved.</p>
            </Col>
          </Row>
        </Container>
      </footer>
    </>
  )
}

export default HomePage
