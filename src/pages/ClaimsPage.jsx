"use client"

import { useState } from "react"
import { useSelector } from "react-redux"
import { Formik, Form as FormikForm, Field, ErrorMessage } from "formik"
import * as Yup from "yup"
import { Container, Row, Col, Card, Button, Tabs, Tab, Alert, Badge, Modal, ProgressBar } from "react-bootstrap"

const claimValidationSchema = Yup.object({
  policyId: Yup.string().required("Please select a policy"),
  claimType: Yup.string().required("Claim type is required"),
  incidentDate: Yup.date().required("Incident date is required"),
  description: Yup.string().min(10, "Description must be at least 10 characters").required("Description is required"),
})

function ClaimsPage() {
  const { userPolicies } = useSelector((state) => state.policy)
  const [claims, setClaims] = useState([
    {
      id: 1,
      policyId: 1,
      claimType: "Hospitalization",
      amount: 5000,
      status: "Approved",
      submitDate: new Date(new Date().setDate(new Date().getDate() - 15)).toISOString(),
      approvalDate: new Date(new Date().setDate(new Date().getDate() - 5)).toISOString(),
      description: "Emergency room visit and hospitalization",
    },
    {
      id: 2,
      policyId: 3,
      claimType: "Accident",
      amount: 2000,
      status: "Under Review",
      submitDate: new Date(new Date().setDate(new Date().getDate() - 3)).toISOString(),
      approvalDate: null,
      description: "Minor vehicle collision damage",
    },
  ])
  const [showNewClaimModal, setShowNewClaimModal] = useState(false)
  const [selectedClaim, setSelectedClaim] = useState(null)
  const [showClaimDetailsModal, setShowClaimDetailsModal] = useState(false)

  const handleFileNewClaim = (values) => {
    const newClaim = {
      id: claims.length + 1,
      ...values,
      amount: 0,
      status: "Pending Review",
      submitDate: new Date().toISOString(),
      approvalDate: null,
    }
    setClaims([...claims, newClaim])
    setShowNewClaimModal(false)
  }

  const getStatusBadge = (status) => {
    const variants = {
      Approved: "success",
      "Under Review": "warning",
      "Pending Review": "info",
      Rejected: "danger",
    }
    return <Badge bg={variants[status] || "secondary"}>{status}</Badge>
  }

  const getClaimProgress = (status) => {
    const progress = {
      "Pending Review": 25,
      "Under Review": 50,
      Approved: 100,
      Rejected: 0,
    }
    return progress[status] || 0
  }

  const activeClaims = claims.filter((c) => c.status === "Under Review" || c.status === "Pending Review")
  const completedClaims = claims.filter((c) => c.status === "Approved" || c.status === "Rejected")

  return (
    <Container className="py-5">
      <Row className="mb-4">
        <Col>
          <h2 className="text-primary">Insurance Claims</h2>
        </Col>
        <Col className="text-end">
          <Button onClick={() => setShowNewClaimModal(true)} className="btn-primary">
            File New Claim
          </Button>
        </Col>
      </Row>

      <Tabs defaultActiveKey="active" className="mb-4">
        <Tab eventKey="active" title={`Active Claims (${activeClaims.length})`}>
          <div className="mt-4">
            {activeClaims.length > 0 ? (
              <Row className="g-4">
                {activeClaims.map((claim) => (
                  <Col key={claim.id} md={6} lg={4}>
                    <Card className="shadow">
                      <Card.Body>
                        <div className="d-flex justify-content-between align-items-start mb-3">
                          <h5 className="text-primary mb-0">{claim.claimType}</h5>
                          {getStatusBadge(claim.status)}
                        </div>
                        <p className="text-muted small mb-3">{claim.description}</p>

                        <div className="mb-3">
                          <p className="mb-1 small text-muted">Claim Status</p>
                          <ProgressBar
                            now={getClaimProgress(claim.status)}
                            variant={claim.status === "Approved" ? "success" : "warning"}
                            className="mb-2"
                          />
                          <p className="small mb-0">
                            <strong>Submitted:</strong> {new Date(claim.submitDate).toLocaleDateString()}
                          </p>
                        </div>

                        <Button
                          variant="outline-primary"
                          size="sm"
                          className="w-100"
                          onClick={() => {
                            setSelectedClaim(claim)
                            setShowClaimDetailsModal(true)
                          }}
                        >
                          View Details
                        </Button>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            ) : (
              <Alert variant="info">No active claims</Alert>
            )}
          </div>
        </Tab>

        <Tab eventKey="completed" title={`Completed (${completedClaims.length})`}>
          <div className="mt-4">
            {completedClaims.length > 0 ? (
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead className="table-light">
                    <tr>
                      <th>Claim Type</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Submitted</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {completedClaims.map((claim) => (
                      <tr key={claim.id}>
                        <td className="fw-bold">{claim.claimType}</td>
                        <td>${claim.amount.toLocaleString()}</td>
                        <td>{getStatusBadge(claim.status)}</td>
                        <td>{new Date(claim.submitDate).toLocaleDateString()}</td>
                        <td>
                          <Button
                            variant="outline-primary"
                            size="sm"
                            onClick={() => {
                              setSelectedClaim(claim)
                              setShowClaimDetailsModal(true)
                            }}
                          >
                            View
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <Alert variant="info">No completed claims</Alert>
            )}
          </div>
        </Tab>

        <Tab eventKey="history" title="Claim History">
          <div className="mt-4">
            {claims.length > 0 ? (
              <div className="timeline">
                {claims
                  .sort((a, b) => new Date(b.submitDate) - new Date(a.submitDate))
                  .map((claim, idx) => (
                    <div key={claim.id} className="mb-4">
                      <Card className="shadow-sm">
                        <Card.Body>
                          <div className="d-flex justify-content-between align-items-start">
                            <div>
                              <h6 className="text-primary mb-1">Claim #{claim.id}</h6>
                              <p className="mb-1">
                                <strong>{claim.claimType}</strong> - {claim.description}
                              </p>
                              <p className="small text-muted mb-0">
                                Submitted: {new Date(claim.submitDate).toLocaleDateString()}
                              </p>
                            </div>
                            <div className="text-end">
                              {getStatusBadge(claim.status)}
                              <p className="fw-bold mt-2">Amount Claimed: ${claim.amount.toLocaleString()}</p>
                            </div>
                          </div>
                        </Card.Body>
                      </Card>
                    </div>
                  ))}
              </div>
            ) : (
              <Alert variant="info">No claim history</Alert>
            )}
          </div>
        </Tab>
      </Tabs>

      <Modal show={showNewClaimModal} onHide={() => setShowNewClaimModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>File a New Claim</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Formik
            initialValues={{
              policyId: "",
              claimType: "",
              incidentDate: "",
              description: "",
            }}
            validationSchema={claimValidationSchema}
            onSubmit={handleFileNewClaim}
          >
            {({ isSubmitting, errors, touched, values }) => (
              <FormikForm>
                <div className="mb-3">
                  <label htmlFor="policyId" className="form-label">
                    Select Policy
                  </label>
                  <Field
                    as="select"
                    className={`form-select ${touched.policyId && errors.policyId ? "is-invalid" : ""}`}
                    id="policyId"
                    name="policyId"
                  >
                    <option value="">-- Choose a policy --</option>
                    {userPolicies.map((policy) => (
                      <option key={policy.id} value={policy.id}>
                        {policy.name} - {policy.category}
                      </option>
                    ))}
                  </Field>
                  <ErrorMessage name="policyId" component="div" className="invalid-feedback d-block" />
                </div>

                <div className="mb-3">
                  <label htmlFor="claimType" className="form-label">
                    Claim Type
                  </label>
                  <Field
                    as="select"
                    className={`form-select ${touched.claimType && errors.claimType ? "is-invalid" : ""}`}
                    id="claimType"
                    name="claimType"
                  >
                    <option value="">-- Select claim type --</option>
                    <option value="Medical">Medical</option>
                    <option value="Accident">Accident</option>
                    <option value="Hospitalization">Hospitalization</option>
                    <option value="Property Damage">Property Damage</option>
                    <option value="Other">Other</option>
                  </Field>
                  <ErrorMessage name="claimType" component="div" className="invalid-feedback d-block" />
                </div>

                <div className="mb-3">
                  <label htmlFor="incidentDate" className="form-label">
                    Date of Incident
                  </label>
                  <Field
                    as="input"
                    type="date"
                    className={`form-control ${touched.incidentDate && errors.incidentDate ? "is-invalid" : ""}`}
                    id="incidentDate"
                    name="incidentDate"
                  />
                  <ErrorMessage name="incidentDate" component="div" className="invalid-feedback d-block" />
                </div>

                <div className="mb-3">
                  <label htmlFor="description" className="form-label">
                    Claim Description
                  </label>
                  <Field
                    as="textarea"
                    rows="4"
                    className={`form-control ${touched.description && errors.description ? "is-invalid" : ""}`}
                    id="description"
                    name="description"
                    placeholder="Provide details about your claim..."
                  />
                  <ErrorMessage name="description" component="div" className="invalid-feedback d-block" />
                </div>

                <Alert variant="info" className="small">
                  Please provide as much detail as possible. You'll be able to upload documents and photos in the next
                  step.
                </Alert>

                <Button type="submit" className="btn-primary w-100" disabled={isSubmitting}>
                  {isSubmitting ? "Filing Claim..." : "Continue"}
                </Button>
              </FormikForm>
            )}
          </Formik>
        </Modal.Body>
      </Modal>

      <Modal show={showClaimDetailsModal} onHide={() => setShowClaimDetailsModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Claim Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedClaim && (
            <>
              <div className="mb-4">
                <h6 className="text-primary mb-3">Claim Information</h6>
                <p>
                  <strong>Claim ID:</strong> #{selectedClaim.id}
                </p>
                <p>
                  <strong>Type:</strong> {selectedClaim.claimType}
                </p>
                <p>
                  <strong>Status:</strong> {getStatusBadge(selectedClaim.status)}
                </p>
                <p>
                  <strong>Amount:</strong> ${selectedClaim.amount.toLocaleString()}
                </p>
              </div>

              <div className="mb-4">
                <h6 className="text-primary mb-3">Timeline</h6>
                <p>
                  <strong>Submitted:</strong> {new Date(selectedClaim.submitDate).toLocaleDateString()}
                </p>
                {selectedClaim.approvalDate && (
                  <p>
                    <strong>Approved:</strong> {new Date(selectedClaim.approvalDate).toLocaleDateString()}
                  </p>
                )}
              </div>

              <div className="mb-4">
                <h6 className="text-primary mb-3">Description</h6>
                <p className="text-muted">{selectedClaim.description}</p>
              </div>

              <div>
                <h6 className="text-primary mb-3">Status Progress</h6>
                <ProgressBar
                  now={getClaimProgress(selectedClaim.status)}
                  variant={selectedClaim.status === "Approved" ? "success" : "warning"}
                  label={`${getClaimProgress(selectedClaim.status)}%`}
                />
              </div>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowClaimDetailsModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  )
}

export default ClaimsPage
