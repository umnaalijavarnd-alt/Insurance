"use client"

import { useState } from "react"
import { useSelector, useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom"
import { Container, Row, Col, Card, Button, Form, Pagination } from "react-bootstrap"
import { setFilter, addToComparison } from "../redux/slices/policySlice"

function SearchPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { policies, filteredPolicies, filters, selectedPolicies } = useSelector((state) => state.policy)
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 6

  const categories = ["All", ...new Set(policies.map((p) => p.category))]

  const handleCategoryChange = (category) => {
    dispatch(setFilter({ category }))
    setCurrentPage(1)
  }

  const handleSearchChange = (searchTerm) => {
    dispatch(setFilter({ searchTerm }))
    setCurrentPage(1)
  }

  const handlePriceChange = (priceRange) => {
    dispatch(setFilter({ priceRange }))
    setCurrentPage(1)
  }

  const handleAddToComparison = (policy) => {
    dispatch(addToComparison(policy))
  }

  const handleViewDetails = (id) => {
    navigate(`/policy/${id}`)
  }

  const totalPages = Math.ceil(filteredPolicies.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const currentPolicies = filteredPolicies.slice(startIndex, startIndex + itemsPerPage)

  return (
    <Container fluid className="py-5">
      <Row className="g-4">
        <Col lg={3}>
          <Card className="shadow-sm">
            <Card.Body>
              <h5 className="text-primary mb-4">Filters</h5>

              <div className="mb-4">
                <h6 className="fw-bold mb-3">Category</h6>
                {categories.map((cat) => (
                  <Form.Check
                    key={cat}
                    type="radio"
                    name="category"
                    label={cat}
                    value={cat}
                    checked={filters.category === cat}
                    onChange={() => handleCategoryChange(cat)}
                    className="mb-2"
                  />
                ))}
              </div>

              <div className="mb-4">
                <h6 className="fw-bold mb-3">Price Range</h6>
                <Form.Range
                  min="0"
                  max="300"
                  value={filters.priceRange[1]}
                  onChange={(e) => handlePriceChange([0, Number.parseInt(e.target.value)])}
                  className="mb-2"
                />
                <small className="text-muted">Up to ${filters.priceRange[1]}/month</small>
              </div>

              <div className="p-3 bg-light rounded">
                <p className="small mb-0">
                  <strong>Comparing: {selectedPolicies.length}</strong>
                </p>
                {selectedPolicies.length > 0 && (
                  <Button
                    variant="outline-primary"
                    size="sm"
                    className="mt-2 w-100"
                    onClick={() => navigate("/compare")}
                  >
                    View Comparison
                  </Button>
                )}
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={9}>
          <div className="mb-4">
            <Form.Control
              type="text"
              placeholder="Search policies..."
              value={filters.searchTerm}
              onChange={(e) => handleSearchChange(e.target.value)}
              size="lg"
            />
          </div>

          <div className="mb-4 d-flex justify-content-between align-items-center">
            <h4>{filteredPolicies.length} Policies Found</h4>
            {selectedPolicies.length > 0 && <small className="text-muted">Selected: {selectedPolicies.length}</small>}
          </div>

          {currentPolicies.length > 0 ? (
            <>
              <Row className="g-4 mb-4">
                {currentPolicies.map((policy) => (
                  <Col key={policy.id} md={6} lg={4}>
                    <Card className="policy-card h-100 shadow-sm">
                      <Card.Body>
                        <div className="d-flex justify-content-between align-items-start mb-3">
                          <div>
                            <span className="badge bg-secondary">{policy.category}</span>
                          </div>
                          <Form.Check
                            type="checkbox"
                            checked={selectedPolicies.some((p) => p.id === policy.id)}
                            onChange={() => handleAddToComparison(policy)}
                            label="Compare"
                          />
                        </div>
                        <h5 className="text-primary mb-2">{policy.name}</h5>
                        <p className="text-muted small mb-3">{policy.description}</p>

                        <div className="mb-3">
                          <p className="mb-1 text-muted small">Premium</p>
                          <p className="mb-3 fw-bold" style={{ fontSize: "1.5rem", color: "var(--primary-color)" }}>
                            ${policy.price}
                            <span className="small text-muted">/month</span>
                          </p>
                        </div>

                        <div className="row mb-3">
                          <div className="col-6">
                            <p className="mb-0 text-muted small">Coverage</p>
                            <p className="mb-0 fw-bold small">{policy.coverage}</p>
                          </div>
                          <div className="col-6">
                            <p className="mb-0 text-muted small">Deductible</p>
                            <p className="mb-0 fw-bold small">{policy.deductible}</p>
                          </div>
                        </div>

                        <ul className="small mb-3" style={{ paddingLeft: "1.5rem" }}>
                          {policy.benefits.map((benefit, idx) => (
                            <li key={idx}>{benefit}</li>
                          ))}
                        </ul>

                        <Button className="w-100 btn-primary" onClick={() => handleViewDetails(policy.id)}>
                          View Details
                        </Button>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>

              {totalPages > 1 && (
                <div className="d-flex justify-content-center">
                  <Pagination>
                    <Pagination.First onClick={() => setCurrentPage(1)} disabled={currentPage === 1} />
                    <Pagination.Prev
                      onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                    />
                    {Array.from({ length: totalPages }, (_, i) => (
                      <Pagination.Item key={i + 1} active={currentPage === i + 1} onClick={() => setCurrentPage(i + 1)}>
                        {i + 1}
                      </Pagination.Item>
                    ))}
                    <Pagination.Next
                      onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                      disabled={currentPage === totalPages}
                    />
                    <Pagination.Last onClick={() => setCurrentPage(totalPages)} disabled={currentPage === totalPages} />
                  </Pagination>
                </div>
              )}
            </>
          ) : (
            <Card className="text-center">
              <Card.Body className="py-5">
                <h5>No policies found</h5>
                <p className="text-muted">Try adjusting your search filters</p>
              </Card.Body>
            </Card>
          )}
        </Col>
      </Row>
    </Container>
  )
}

export default SearchPage
