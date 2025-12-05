"use client"
import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { Container, Row, Col, Card, Button, ProgressBar, Alert } from "react-bootstrap"

function DashboardPage() {
  const navigate = useNavigate()
  const { user } = useSelector((state) => state.auth)
  const { userPolicies } = useSelector((state) => state.policy)

  const upcomingExpirations = userPolicies
    .filter((p) => new Date(p.expiryDate) > new Date())
    .sort((a, b) => new Date(a.expiryDate) - new Date(b.expiryDate))
    .slice(0, 3)

  const getExpirationStatus = (expiryDate) => {
    const today = new Date()
    const expiry = new Date(expiryDate)
    const daysUntilExpiry = Math.floor((expiry - today) / (1000 * 60 * 60 * 24))

    if (daysUntilExpiry < 0) return { status: "Expired", color: "danger" }
    if (daysUntilExpiry < 30) return { status: "Expiring Soon", color: "warning" }
    return { status: "Active", color: "success" }
  }

  return (
    <Container className="py-5">
      <Row className="mb-5">
        <Col>
          <Card className="shadow bg-primary text-white">
            <Card.Body className="p-5">
              <h2 className="mb-2">Welcome back, {user?.fullName || user?.email}!</h2>
              <p className="mb-0">Manage your insurance policies and claims from one place</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="g-4 mb-5">
        <Col md={6} lg={3}>
          <Card className="text-center shadow">
            <Card.Body>
              <h3 className="text-primary fw-bold">{userPolicies.length}</h3>
              <p className="text-muted mb-0">Active Policies</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="text-center shadow">
            <Card.Body>
              <h3 className="text-success fw-bold">${userPolicies.reduce((sum, p) => sum + p.price, 0).toFixed(2)}</h3>
              <p className="text-muted mb-0">Monthly Cost</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="text-center shadow">
            <Card.Body>
              <h3 className="text-warning fw-bold">{upcomingExpirations.length}</h3>
              <p className="text-muted mb-0">Expiring Soon</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="text-center shadow">
            <Card.Body>
              <h3 className="text-info fw-bold">24/7</h3>
              <p className="text-muted mb-0">Support Available</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mb-5">
        <Col>
          <h3 className="text-primary mb-4">Upcoming Expirations</h3>
          {upcomingExpirations.length > 0 ? (
            <Row className="g-4">
              {upcomingExpirations.map((policy) => {
                const expiryStatus = getExpirationStatus(policy.expiryDate)
                return (
                  <Col key={policy.id} md={4}>
                    <Card className="shadow">
                      <Card.Body>
                        <div className="d-flex justify-content-between align-items-start mb-3">
                          <h5 className="text-primary mb-0">{policy.name}</h5>
                          <span className={`badge bg-${expiryStatus.color}`}>{expiryStatus.status}</span>
                        </div>
                        <p className="text-muted small mb-2">
                          Expires: {new Date(policy.expiryDate).toLocaleDateString()}
                        </p>
                        <ProgressBar
                          now={Math.max(0, Math.min(100, (365 / 365) * 100))}
                          variant={expiryStatus.color}
                          className="mb-3"
                        />
                        <Button
                          variant="outline-primary"
                          size="sm"
                          className="w-100"
                          onClick={() => navigate(`/policy/${policy.id}`)}
                        >
                          Renew Policy
                        </Button>
                      </Card.Body>
                    </Card>
                  </Col>
                )
              })}
            </Row>
          ) : (
            <Alert variant="info">No expiring policies in the next 90 days</Alert>
          )}
        </Col>
      </Row>

      <Row className="mb-5">
        <Col>
          <h3 className="text-primary mb-4">Quick Actions</h3>
          <Row className="g-3">
            <Col md={6} lg={3}>
              <Card
                className="text-center shadow cursor-pointer"
                style={{ cursor: "pointer" }}
                onClick={() => navigate("/search")}
              >
                <Card.Body className="p-4">
                  <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>🔍</div>
                  <h6>Browse Policies</h6>
                  <p className="text-muted small">Explore new coverage options</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6} lg={3}>
              <Card
                className="text-center shadow cursor-pointer"
                style={{ cursor: "pointer" }}
                onClick={() => navigate("/my-policies")}
              >
                <Card.Body className="p-4">
                  <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>📋</div>
                  <h6>My Policies</h6>
                  <p className="text-muted small">View all your policies</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6} lg={3}>
              <Card
                className="text-center shadow cursor-pointer"
                style={{ cursor: "pointer" }}
                onClick={() => navigate("/claims")}
              >
                <Card.Body className="p-4">
                  <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>🏥</div>
                  <h6>File a Claim</h6>
                  <p className="text-muted small">Start a new claim</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6} lg={3}>
              <Card
                className="text-center shadow cursor-pointer"
                style={{ cursor: "pointer" }}
                onClick={() => navigate("/profile")}
              >
                <Card.Body className="p-4">
                  <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>👤</div>
                  <h6>Profile</h6>
                  <p className="text-muted small">Manage your account</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>

      <Row>
        <Col>
          <Card className="shadow bg-light border-0">
            <Card.Body className="p-4">
              <h5 className="text-primary mb-3">Need Help?</h5>
              <p className="text-muted mb-3">
                Our customer support team is available 24/7 to assist you with any questions about your policies or
                claims.
              </p>
              <Button className="btn-primary">Contact Support</Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}

export default DashboardPage
