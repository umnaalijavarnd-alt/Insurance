"use client"

import { useState } from "react"
import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { Container, Row, Col, Card, Button, Tabs, Tab, Badge, Modal } from "react-bootstrap"

function MyPoliciesPage() {
  const navigate = useNavigate()
  const { userPolicies } = useSelector((state) => state.policy)
  const [selectedPolicy, setSelectedPolicy] = useState(null)
  const [showModal, setShowModal] = useState(false)

  const activePolicies = userPolicies.filter((p) => new Date(p.expiryDate) > new Date())
  const expiredPolicies = userPolicies.filter((p) => new Date(p.expiryDate) <= new Date())

  const handleViewDetails = (policy) => {
    setSelectedPolicy(policy)
    setShowModal(true)
  }

  const getStatusBadge = (expiryDate) => {
    if (new Date(expiryDate) <= new Date()) {
      return <Badge bg="danger">Expired</Badge>
    }
    return <Badge bg="success">Active</Badge>
  }

  return (
    <Container className="py-5">
      <Row className="mb-4">
        <Col>
          <h2 className="text-primary">My Policies</h2>
        </Col>
        <Col className="text-end">
          <Button onClick={() => navigate("/search")} className="btn-primary">
            Add New Policy
          </Button>
        </Col>
      </Row>

      {userPolicies.length === 0 ? (
        <Card className="text-center">
          <Card.Body className="py-5">
            <h5>No Policies Yet</h5>
            <p className="text-muted">Start shopping for insurance policies today</p>
            <Button onClick={() => navigate("/search")} className="btn-primary">
              Browse Policies
            </Button>
          </Card.Body>
        </Card>
      ) : (
        <Tabs defaultActiveKey="active" className="mb-4">
          <Tab eventKey="active" title={`Active (${activePolicies.length})`}>
            <div className="mt-4">
              <Row className="g-4">
                {activePolicies.length > 0 ? (
                  activePolicies.map((policy) => (
                    <Col key={policy.id} md={6} lg={4}>
                      <Card className="policy-card h-100 shadow">
                        <Card.Body>
                          <div className="d-flex justify-content-between align-items-start mb-3">
                            <h5 className="text-primary mb-0">{policy.name}</h5>
                            {getStatusBadge(policy.expiryDate)}
                          </div>
                          <p className="text-muted small mb-3">{policy.description}</p>

                          <div className="mb-3">
                            <p className="mb-1 text-muted small">Premium</p>
                            <p className="fw-bold" style={{ fontSize: "1.25rem", color: "var(--primary-color)" }}>
                              ${policy.price}
                              <span className="small text-muted">/month</span>
                            </p>
                          </div>

                          <div className="row mb-3 small">
                            <div className="col-6">
                              <p className="text-muted mb-1">Started</p>
                              <p className="fw-bold mb-0">{new Date(policy.startDate).toLocaleDateString()}</p>
                            </div>
                            <div className="col-6">
                              <p className="text-muted mb-1">Expires</p>
                              <p className="fw-bold mb-0">{new Date(policy.expiryDate).toLocaleDateString()}</p>
                            </div>
                          </div>

                          <Button
                            variant="outline-primary"
                            size="sm"
                            className="w-100 mb-2"
                            onClick={() => handleViewDetails(policy)}
                          >
                            View Details
                          </Button>
                          <Button
                            variant="outline-success"
                            size="sm"
                            className="w-100"
                            onClick={() => navigate("/claims")}
                          >
                            File Claim
                          </Button>
                        </Card.Body>
                      </Card>
                    </Col>
                  ))
                ) : (
                  <Col>
                    <p className="text-muted">No active policies</p>
                  </Col>
                )}
              </Row>
            </div>
          </Tab>

          <Tab eventKey="expired" title={`Expired (${expiredPolicies.length})`}>
            <div className="mt-4">
              <Row className="g-4">
                {expiredPolicies.length > 0 ? (
                  expiredPolicies.map((policy) => (
                    <Col key={policy.id} md={6} lg={4}>
                      <Card className="policy-card h-100 shadow opacity-75">
                        <Card.Body>
                          <div className="d-flex justify-content-between align-items-start mb-3">
                            <h5 className="text-muted mb-0">{policy.name}</h5>
                            {getStatusBadge(policy.expiryDate)}
                          </div>
                          <p className="text-muted small mb-3">{policy.description}</p>

                          <div className="mb-3">
                            <p className="mb-1 text-muted small">Premium</p>
                            <p className="fw-bold" style={{ fontSize: "1.25rem" }}>
                              ${policy.price}
                              <span className="small text-muted">/month</span>
                            </p>
                          </div>

                          <div className="row mb-3 small">
                            <div className="col-6">
                              <p className="text-muted mb-1">Started</p>
                              <p className="fw-bold mb-0">{new Date(policy.startDate).toLocaleDateString()}</p>
                            </div>
                            <div className="col-6">
                              <p className="text-muted mb-1">Expired</p>
                              <p className="fw-bold mb-0">{new Date(policy.expiryDate).toLocaleDateString()}</p>
                            </div>
                          </div>

                          <Button className="w-100" onClick={() => navigate(`/checkout/${policy.id}`)}>
                            Renew Policy
                          </Button>
                        </Card.Body>
                      </Card>
                    </Col>
                  ))
                ) : (
                  <Col>
                    <p className="text-muted">No expired policies</p>
                  </Col>
                )}
              </Row>
            </div>
          </Tab>
        </Tabs>
      )}

      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{selectedPolicy?.name}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedPolicy && (
            <>
              <h6 className="text-primary mb-3">Policy Information</h6>
              <p>
                <strong>Category:</strong> {selectedPolicy.category}
              </p>
              <p>
                <strong>Type:</strong> {selectedPolicy.type}
              </p>
              <p>
                <strong>Coverage:</strong> {selectedPolicy.coverage}
              </p>
              <p>
                <strong>Deductible:</strong> {selectedPolicy.deductible}
              </p>
              <p>
                <strong>Monthly Premium:</strong> ${selectedPolicy.price}
              </p>

              <hr />

              <h6 className="text-primary mb-3">Policy Terms</h6>
              <p>
                <strong>Active Since:</strong> {new Date(selectedPolicy.startDate).toLocaleDateString()}
              </p>
              <p>
                <strong>Expires:</strong> {new Date(selectedPolicy.expiryDate).toLocaleDateString()}
              </p>

              <hr />

              <h6 className="text-primary mb-3">Benefits</h6>
              <ul>
                {selectedPolicy.benefits.map((benefit, idx) => (
                  <li key={idx}>{benefit}</li>
                ))}
              </ul>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Close
          </Button>
          <Button
            className="btn-primary"
            onClick={() => {
              setShowModal(false)
              navigate("/claims")
            }}
          >
            File Claim
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  )
}

export default MyPoliciesPage
