"use client"
import { useSelector, useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom"
import { Container, Row, Col, Card, Button } from "react-bootstrap"
import { removeFromComparison } from "../redux/slices/policySlice"

function ComparisonPage() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { selectedPolicies } = useSelector((state) => state.policy)

  if (selectedPolicies.length === 0) {
    return (
      <Container className="py-5 text-center">
        <h3>No Policies to Compare</h3>
        <p className="text-muted">Select policies from search to compare</p>
        <Button onClick={() => navigate("/search")} className="mt-3">
          Browse Policies
        </Button>
      </Container>
    )
  }

  const handleRemove = (id) => {
    dispatch(removeFromComparison(id))
  }

  return (
    <Container fluid className="py-5">
      <div className="mb-4">
        <h2 className="text-primary mb-2">Policy Comparison</h2>
        <p className="text-muted">
          Comparing {selectedPolicies.length} policy ({selectedPolicies.length > 1 ? "policies" : "policy"})
        </p>
      </div>

      <div className="d-none d-lg-block">
        <div className="table-responsive">
          <table className="table table-bordered">
            <tbody>
              <tr className="table-light">
                <td className="fw-bold" width="20%">
                  Feature
                </td>
                {selectedPolicies.map((policy) => (
                  <td key={policy.id} className="text-center fw-bold" width="20%">
                    {policy.name}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="fw-bold">Category</td>
                {selectedPolicies.map((policy) => (
                  <td key={policy.id} className="text-center">
                    {policy.category}
                  </td>
                ))}
              </tr>

              <tr className="table-light">
                <td className="fw-bold">Monthly Premium</td>
                {selectedPolicies.map((policy) => (
                  <td key={policy.id} className="text-center fw-bold" style={{ color: "var(--primary-color)" }}>
                    ${policy.price}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="fw-bold">Coverage</td>
                {selectedPolicies.map((policy) => (
                  <td key={policy.id} className="text-center">
                    {policy.coverage}
                  </td>
                ))}
              </tr>

              <tr className="table-light">
                <td className="fw-bold">Deductible</td>
                {selectedPolicies.map((policy) => (
                  <td key={policy.id} className="text-center">
                    {policy.deductible}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="fw-bold">Type</td>
                {selectedPolicies.map((policy) => (
                  <td key={policy.id} className="text-center">
                    {policy.type}
                  </td>
                ))}
              </tr>

              <tr className="table-light">
                <td colSpan={selectedPolicies.length + 1} className="fw-bold">
                  Benefits
                </td>
              </tr>

              {Math.max(...selectedPolicies.map((p) => p.benefits.length)) > 0 &&
                Array.from({ length: Math.max(...selectedPolicies.map((p) => p.benefits.length)) }, (_, idx) => (
                  <tr key={`benefit-${idx}`}>
                    <td className="fw-bold">Benefit {idx + 1}</td>
                    {selectedPolicies.map((policy) => (
                      <td key={policy.id} className="text-center text-muted small">
                        {policy.benefits[idx] || "-"}
                      </td>
                    ))}
                  </tr>
                ))}

              <tr className="table-light">
                <td className="fw-bold">Action</td>
                {selectedPolicies.map((policy) => (
                  <td key={policy.id} className="text-center">
                    <Button
                      size="sm"
                      variant="outline-primary"
                      className="me-2"
                      onClick={() => navigate("/checkout/" + policy.id)}
                    >
                      Buy
                    </Button>
                    <Button size="sm" variant="outline-danger" onClick={() => handleRemove(policy.id)}>
                      Remove
                    </Button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="d-lg-none">
        <Row className="g-3">
          {selectedPolicies.map((policy) => (
            <Col key={policy.id} md={6}>
              <Card className="shadow">
                <Card.Body>
                  <h5 className="text-primary mb-3">{policy.name}</h5>
                  <p className="mb-2">
                    <strong>Category:</strong> {policy.category}
                  </p>
                  <p className="mb-2">
                    <strong>Monthly Premium:</strong>{" "}
                    <span style={{ color: "var(--primary-color)", fontWeight: "bold" }}>${policy.price}</span>
                  </p>
                  <p className="mb-2">
                    <strong>Coverage:</strong> {policy.coverage}
                  </p>
                  <p className="mb-3">
                    <strong>Deductible:</strong> {policy.deductible}
                  </p>
                  <div className="d-flex gap-2">
                    <Button
                      size="sm"
                      className="btn-primary flex-grow-1"
                      onClick={() => navigate("/checkout/" + policy.id)}
                    >
                      Buy
                    </Button>
                    <Button size="sm" variant="outline-danger" onClick={() => handleRemove(policy.id)}>
                      Remove
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </Container>
  )
}

export default ComparisonPage
