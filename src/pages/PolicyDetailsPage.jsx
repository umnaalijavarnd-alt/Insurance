"use client"

import { useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { useSelector, useDispatch } from "react-redux"
import { Container, Row, Col, Card, Button, Breadcrumb, Alert } from "react-bootstrap"
import { addToComparison } from "../redux/slices/policySlice"

function PolicyDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { policies } = useSelector((state) => state.policy)
  const { user } = useSelector((state) => state.auth)
  const [showAlert, setShowAlert] = useState(false)

  const policy = policies.find((p) => p.id === Number.parseInt(id))

  if (!policy) {
    return (
      <Container className="py-5 text-center">
        <h3>Policy not found</h3>
        <Button onClick={() => navigate("/search")} className="mt-3">
          Back to Search
        </Button>
      </Container>
    )
  }

  const handleBuyNow = () => {
    if (!user) {
      navigate("/login")
      return
    }
    navigate(`/checkout/${policy.id}`)
  }

  const handleAddComparison = () => {
    dispatch(addToComparison(policy))
    setShowAlert(true)
    setTimeout(() => setShowAlert(false), 2000)
  }

  return (
    <Container className="py-5">
      <Breadcrumb className="mb-4">
        <Breadcrumb.Item onClick={() => navigate("/")} style={{ cursor: "pointer" }}>
          Home
        </Breadcrumb.Item>
        <Breadcrumb.Item onClick={() => navigate("/search")} style={{ cursor: "pointer" }}>
          Search
        </Breadcrumb.Item>
        <Breadcrumb.Item active>{policy.name}</Breadcrumb.Item>
      </Breadcrumb>

      {showAlert && (
        <Alert variant="success" dismissible onClose={() => setShowAlert(false)}>
          Added to comparison! <a href="/compare">View comparison</a>
        </Alert>
      )}

      <Row className="g-4">
        <Col lg={8}>
          <Card className="shadow mb-4">
            <Card.Body className="p-5">
              <div className="d-flex justify-content-between align-items-start mb-4">
                <div>
                  <span className="badge bg-secondary mb-3">{policy.category}</span>
                  <h1 className="text-primary">{policy.name}</h1>
                  <p className="text-muted mb-0">{policy.type}</p>
                </div>
              </div>

              <hr />

              <h5 className="text-primary mb-3">Overview</h5>
              <p className="lead">{policy.description}</p>

              <h5 className="text-primary mb-3 mt-4">Key Benefits</h5>
              <ul className="list-group list-group-flush">
                {policy.benefits.map((benefit, idx) => (
                  <li key={idx} className="list-group-item">
                    <i className="bi bi-check-circle-fill text-success me-2"></i>
                    {benefit}
                  </li>
                ))}
              </ul>

              <h5 className="text-primary mb-3 mt-4">Coverage Details</h5>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <div className="p-3 bg-light rounded">
                    <p className="text-muted small mb-1">Total Coverage</p>
                    <p className="fw-bold" style={{ fontSize: "1.25rem" }}>
                      {policy.coverage}
                    </p>
                  </div>
                </div>
                <div className="col-md-6 mb-3">
                  <div className="p-3 bg-light rounded">
                    <p className="text-muted small mb-1">Deductible</p>
                    <p className="fw-bold" style={{ fontSize: "1.25rem" }}>
                      {policy.deductible}
                    </p>
                  </div>
                </div>
              </div>

              <h5 className="text-primary mb-3 mt-4">Terms & Conditions</h5>
              <Card className="bg-light">
                <Card.Body>
                  <p className="small mb-0">
                    This policy covers the benefits outlined above. Please review the full policy document for complete
                    terms and conditions. Claims must be filed within 30 days of the incident. Waiting periods may
                    apply. Additional exclusions and limitations apply.
                  </p>
                </Card.Body>
              </Card>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="shadow sticky-lg-top" style={{ top: "1rem" }}>
            <Card.Body className="p-4">
              <h4 className="text-primary mb-4">Premium Price</h4>
              <div className="mb-4">
                <p className="text-muted small mb-1">Monthly Rate</p>
                <div style={{ fontSize: "2.5rem", fontWeight: "bold", color: "var(--primary-color)" }}>
                  ${policy.price}
                </div>
                <p className="text-muted small">per month, billed monthly</p>
              </div>

              <Button size="lg" className="w-100 btn-primary mb-2" onClick={handleBuyNow}>
                Buy Now
              </Button>

              <Button variant="outline-primary" size="sm" className="w-100 mb-3" onClick={handleAddComparison}>
                Add to Compare
              </Button>

              <Card className="bg-light border-0">
                <Card.Body className="p-3">
                  <h6 className="text-primary mb-3">Quick Facts</h6>
                  <p className="small mb-2">
                    <strong>Category:</strong> {policy.category}
                  </p>
                  <p className="small mb-2">
                    <strong>Type:</strong> {policy.type}
                  </p>
                  <p className="small mb-0">
                    <strong>Coverage:</strong> {policy.coverage}
                  </p>
                </Card.Body>
              </Card>

              <hr className="my-3" />

              <p className="small text-muted text-center">
                Questions? Contact our support team at support@insurehub.com
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}

export default PolicyDetailsPage
