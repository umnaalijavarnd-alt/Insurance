"use client"

import { useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { useSelector, useDispatch } from "react-redux"
import { Container, Row, Col, Card, Button, Tabs, Tab, Alert } from "react-bootstrap"
import { Formik, Form as FormikForm, Field, ErrorMessage } from "formik"
import * as Yup from "yup"
import { addUserPolicy } from "../redux/slices/policySlice"

const coverageValidationSchema = Yup.object({
  coverageLevel: Yup.string().required("Coverage level is required"),
})

const personalInfoValidationSchema = Yup.object({
  fullName: Yup.string().required("Full name is required"),
  dateOfBirth: Yup.date().required("Date of birth is required"),
  ssn: Yup.string()
    .matches(/^\d{3}-\d{2}-\d{4}$/, "Invalid SSN format")
    .required("SSN is required"),
  phone: Yup.string()
    .matches(/^[0-9-+()]*$/, "Invalid phone number")
    .required("Phone is required"),
  address: Yup.string().required("Address is required"),
  city: Yup.string().required("City is required"),
  state: Yup.string().required("State is required"),
  zipCode: Yup.string().required("Zip code is required"),
})

const paymentValidationSchema = Yup.object({
  cardName: Yup.string().required("Cardholder name is required"),
  cardNumber: Yup.string()
    .matches(/^\d{16}$/, "Card number must be 16 digits")
    .required("Card number is required"),
  expiryDate: Yup.string()
    .matches(/^(0[1-9]|1[0-2])\/\d{2}$/, "Invalid expiry format (MM/YY)")
    .required("Expiry date is required"),
  cvv: Yup.string()
    .matches(/^\d{3}$/, "CVV must be 3 digits")
    .required("CVV is required"),
  billingAddress: Yup.string().required("Billing address is required"),
  billingZip: Yup.string().required("Billing zip code is required"),
})

function CheckoutPage() {
  const { policyId } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { policies } = useSelector((state) => state.policy)
  const { user } = useSelector((state) => state.auth)
  const [activeTab, setActiveTab] = useState("coverage")
  const [completed, setCompleted] = useState({ coverage: false, personalInfo: false, payment: false })
  const [successMessage, setSuccessMessage] = useState("")

  const policy = policies.find((p) => p.id === Number.parseInt(policyId))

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

  const handleCoverageSubmit = (values) => {
    setCompleted({ ...completed, coverage: true })
    setActiveTab("personalInfo")
  }

  const handlePersonalInfoSubmit = (values) => {
    setCompleted({ ...completed, personalInfo: true })
    setActiveTab("payment")
  }

  const handlePaymentSubmit = (values) => {
    try {
      const newPolicy = {
        id: Math.random(),
        ...policy,
        purchaseDate: new Date().toISOString(),
        startDate: new Date().toISOString(),
        expiryDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString(),
        customerInfo: values,
      }
      dispatch(addUserPolicy(newPolicy))
      setSuccessMessage("Policy purchased successfully!")
      setTimeout(() => {
        navigate("/my-policies")
      }, 2000)
    } catch (error) {
      console.error("Error purchasing policy:", error)
    }
  }

  return (
    <Container className="py-5">
      <Row className="mb-4">
        <Col>
          <h2 className="text-primary">Complete Your Purchase</h2>
          <p className="text-muted">{policy.name}</p>
        </Col>
      </Row>

      {successMessage && (
        <Alert variant="success" className="mb-4">
          {successMessage}
        </Alert>
      )}

      <Row className="g-4">
        <Col lg={8}>
          <Card className="shadow">
            <Card.Body className="p-4">
              <Tabs activeKey={activeTab} onSelect={(k) => setActiveTab(k)}>
                <Tab eventKey="coverage" title="1. Coverage" disabled={!completed.coverage && activeTab !== "coverage"}>
                  <div className="mt-4">
                    <Formik
                      initialValues={{ coverageLevel: "" }}
                      validationSchema={coverageValidationSchema}
                      onSubmit={handleCoverageSubmit}
                    >
                      {({ isSubmitting, errors, touched }) => (
                        <FormikForm>
                          <h5 className="mb-4">Select Coverage Level</h5>

                          <div className="mb-4">
                            <div className="form-check mb-3">
                              <Field
                                type="radio"
                                id="basic"
                                name="coverageLevel"
                                value="basic"
                                className="form-check-input"
                              />
                              <label className="form-check-label cursor-pointer" htmlFor="basic">
                                <strong>Basic Coverage</strong>
                                <br />
                                <small className="text-muted">Includes essential benefits only</small>
                              </label>
                            </div>

                            <div className="form-check mb-3">
                              <Field
                                type="radio"
                                id="standard"
                                name="coverageLevel"
                                value="standard"
                                className="form-check-input"
                              />
                              <label className="form-check-label cursor-pointer" htmlFor="standard">
                                <strong>Standard Coverage</strong>
                                <br />
                                <small className="text-muted">All basic benefits plus additional coverage</small>
                              </label>
                            </div>

                            <div className="form-check">
                              <Field
                                type="radio"
                                id="premium"
                                name="coverageLevel"
                                value="premium"
                                className="form-check-input"
                              />
                              <label className="form-check-label cursor-pointer" htmlFor="premium">
                                <strong>Premium Coverage</strong>
                                <br />
                                <small className="text-muted">Maximum coverage with all available benefits</small>
                              </label>
                            </div>
                          </div>

                          <ErrorMessage name="coverageLevel" component="div" className="text-danger mb-3" />

                          <Button type="submit" className="btn-primary" disabled={isSubmitting}>
                            Continue to Personal Information
                          </Button>
                        </FormikForm>
                      )}
                    </Formik>
                  </div>
                </Tab>

                <Tab
                  eventKey="personalInfo"
                  title="2. Personal Info"
                  disabled={!completed.coverage && activeTab !== "personalInfo"}
                >
                  <div className="mt-4">
                    <Formik
                      initialValues={{
                        fullName: user?.fullName || "",
                        dateOfBirth: "",
                        ssn: "",
                        phone: user?.phone || "",
                        address: user?.address || "",
                        city: user?.city || "",
                        state: user?.state || "",
                        zipCode: user?.zipCode || "",
                      }}
                      validationSchema={personalInfoValidationSchema}
                      onSubmit={handlePersonalInfoSubmit}
                    >
                      {({ isSubmitting, errors, touched }) => (
                        <FormikForm>
                          <h5 className="mb-4">Personal Information</h5>

                          <div className="row">
                            <div className="col-md-6 mb-3">
                              <label htmlFor="fullName" className="form-label">
                                Full Name
                              </label>
                              <Field
                                as="input"
                                type="text"
                                className={`form-control ${touched.fullName && errors.fullName ? "is-invalid" : ""}`}
                                id="fullName"
                                name="fullName"
                              />
                              <ErrorMessage name="fullName" component="div" className="invalid-feedback d-block" />
                            </div>
                            <div className="col-md-6 mb-3">
                              <label htmlFor="dateOfBirth" className="form-label">
                                Date of Birth
                              </label>
                              <Field
                                as="input"
                                type="date"
                                className={`form-control ${touched.dateOfBirth && errors.dateOfBirth ? "is-invalid" : ""}`}
                                id="dateOfBirth"
                                name="dateOfBirth"
                              />
                              <ErrorMessage name="dateOfBirth" component="div" className="invalid-feedback d-block" />
                            </div>
                          </div>

                          <div className="row">
                            <div className="col-md-6 mb-3">
                              <label htmlFor="ssn" className="form-label">
                                SSN (XXX-XX-XXXX)
                              </label>
                              <Field
                                as="input"
                                type="text"
                                className={`form-control ${touched.ssn && errors.ssn ? "is-invalid" : ""}`}
                                id="ssn"
                                name="ssn"
                                placeholder="123-45-6789"
                              />
                              <ErrorMessage name="ssn" component="div" className="invalid-feedback d-block" />
                            </div>
                            <div className="col-md-6 mb-3">
                              <label htmlFor="phone" className="form-label">
                                Phone Number
                              </label>
                              <Field
                                as="input"
                                type="text"
                                className={`form-control ${touched.phone && errors.phone ? "is-invalid" : ""}`}
                                id="phone"
                                name="phone"
                              />
                              <ErrorMessage name="phone" component="div" className="invalid-feedback d-block" />
                            </div>
                          </div>

                          <h6 className="mt-4 mb-3">Address</h6>
                          <div className="mb-3">
                            <label htmlFor="address" className="form-label">
                              Street Address
                            </label>
                            <Field
                              as="input"
                              type="text"
                              className={`form-control ${touched.address && errors.address ? "is-invalid" : ""}`}
                              id="address"
                              name="address"
                            />
                            <ErrorMessage name="address" component="div" className="invalid-feedback d-block" />
                          </div>

                          <div className="row">
                            <div className="col-md-6 mb-3">
                              <label htmlFor="city" className="form-label">
                                City
                              </label>
                              <Field
                                as="input"
                                type="text"
                                className={`form-control ${touched.city && errors.city ? "is-invalid" : ""}`}
                                id="city"
                                name="city"
                              />
                              <ErrorMessage name="city" component="div" className="invalid-feedback d-block" />
                            </div>
                            <div className="col-md-3 mb-3">
                              <label htmlFor="state" className="form-label">
                                State
                              </label>
                              <Field
                                as="input"
                                type="text"
                                className={`form-control ${touched.state && errors.state ? "is-invalid" : ""}`}
                                id="state"
                                name="state"
                              />
                              <ErrorMessage name="state" component="div" className="invalid-feedback d-block" />
                            </div>
                            <div className="col-md-3 mb-3">
                              <label htmlFor="zipCode" className="form-label">
                                Zip Code
                              </label>
                              <Field
                                as="input"
                                type="text"
                                className={`form-control ${touched.zipCode && errors.zipCode ? "is-invalid" : ""}`}
                                id="zipCode"
                                name="zipCode"
                              />
                              <ErrorMessage name="zipCode" component="div" className="invalid-feedback d-block" />
                            </div>
                          </div>

                          <Button type="submit" className="btn-primary mt-4" disabled={isSubmitting}>
                            Continue to Payment
                          </Button>
                        </FormikForm>
                      )}
                    </Formik>
                  </div>
                </Tab>

                <Tab
                  eventKey="payment"
                  title="3. Payment"
                  disabled={!completed.personalInfo && activeTab !== "payment"}
                >
                  <div className="mt-4">
                    <Formik
                      initialValues={{
                        cardName: "",
                        cardNumber: "",
                        expiryDate: "",
                        cvv: "",
                        billingAddress: "",
                        billingZip: "",
                      }}
                      validationSchema={paymentValidationSchema}
                      onSubmit={handlePaymentSubmit}
                    >
                      {({ isSubmitting, errors, touched }) => (
                        <FormikForm>
                          <h5 className="mb-4">Payment Information</h5>

                          <Alert variant="info" className="mb-4">
                            This is a demo. Use test card: <strong>4111111111111111</strong>
                          </Alert>

                          <div className="mb-3">
                            <label htmlFor="cardName" className="form-label">
                              Cardholder Name
                            </label>
                            <Field
                              as="input"
                              type="text"
                              className={`form-control ${touched.cardName && errors.cardName ? "is-invalid" : ""}`}
                              id="cardName"
                              name="cardName"
                            />
                            <ErrorMessage name="cardName" component="div" className="invalid-feedback d-block" />
                          </div>

                          <div className="mb-3">
                            <label htmlFor="cardNumber" className="form-label">
                              Card Number
                            </label>
                            <Field
                              as="input"
                              type="text"
                              className={`form-control ${touched.cardNumber && errors.cardNumber ? "is-invalid" : ""}`}
                              id="cardNumber"
                              name="cardNumber"
                              placeholder="1234567890123456"
                            />
                            <ErrorMessage name="cardNumber" component="div" className="invalid-feedback d-block" />
                          </div>

                          <div className="row">
                            <div className="col-md-6 mb-3">
                              <label htmlFor="expiryDate" className="form-label">
                                Expiry Date (MM/YY)
                              </label>
                              <Field
                                as="input"
                                type="text"
                                className={`form-control ${touched.expiryDate && errors.expiryDate ? "is-invalid" : ""}`}
                                id="expiryDate"
                                name="expiryDate"
                                placeholder="12/25"
                              />
                              <ErrorMessage name="expiryDate" component="div" className="invalid-feedback d-block" />
                            </div>
                            <div className="col-md-6 mb-3">
                              <label htmlFor="cvv" className="form-label">
                                CVV
                              </label>
                              <Field
                                as="input"
                                type="text"
                                className={`form-control ${touched.cvv && errors.cvv ? "is-invalid" : ""}`}
                                id="cvv"
                                name="cvv"
                                placeholder="123"
                              />
                              <ErrorMessage name="cvv" component="div" className="invalid-feedback d-block" />
                            </div>
                          </div>

                          <h6 className="mt-4 mb-3">Billing Address</h6>
                          <div className="mb-3">
                            <label htmlFor="billingAddress" className="form-label">
                              Address
                            </label>
                            <Field
                              as="input"
                              type="text"
                              className={`form-control ${touched.billingAddress && errors.billingAddress ? "is-invalid" : ""}`}
                              id="billingAddress"
                              name="billingAddress"
                            />
                            <ErrorMessage name="billingAddress" component="div" className="invalid-feedback d-block" />
                          </div>

                          <div className="mb-3">
                            <label htmlFor="billingZip" className="form-label">
                              Zip Code
                            </label>
                            <Field
                              as="input"
                              type="text"
                              className={`form-control ${touched.billingZip && errors.billingZip ? "is-invalid" : ""}`}
                              id="billingZip"
                              name="billingZip"
                            />
                            <ErrorMessage name="billingZip" component="div" className="invalid-feedback d-block" />
                          </div>

                          <Button type="submit" className="btn-primary mt-4 w-100" disabled={isSubmitting}>
                            {isSubmitting ? "Processing..." : "Complete Purchase"}
                          </Button>
                        </FormikForm>
                      )}
                    </Formik>
                  </div>
                </Tab>
              </Tabs>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="shadow sticky-lg-top" style={{ top: "1rem" }}>
            <Card.Body className="p-4">
              <h5 className="text-primary mb-4">Order Summary</h5>

              <div className="mb-4">
                <p className="text-muted small mb-1">Policy</p>
                <p className="fw-bold mb-3">{policy.name}</p>

                <p className="text-muted small mb-1">Monthly Premium</p>
                <p className="fw-bold mb-3" style={{ fontSize: "1.5rem", color: "var(--primary-color)" }}>
                  ${policy.price}
                </p>

                <p className="text-muted small mb-1">Coverage</p>
                <p className="fw-bold mb-3">{policy.coverage}</p>

                <p className="text-muted small mb-1">Deductible</p>
                <p className="fw-bold">{policy.deductible}</p>
              </div>

              <hr />

              <div className="mb-4">
                <div className="d-flex justify-content-between mb-2">
                  <span>Monthly Premium</span>
                  <span className="fw-bold">${policy.price}</span>
                </div>
                <div className="d-flex justify-content-between">
                  <span>Tax (estimated)</span>
                  <span className="fw-bold">${(policy.price * 0.08).toFixed(2)}</span>
                </div>
              </div>

              <hr />

              <div className="d-flex justify-content-between mb-4">
                <h6 className="fw-bold">Total (First Month)</h6>
                <h6 className="fw-bold" style={{ color: "var(--primary-color)" }}>
                  ${(policy.price * 1.08).toFixed(2)}
                </h6>
              </div>

              <Alert variant="info" className="small">
                Renews monthly at ${policy.price} until cancelled
              </Alert>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}

export default CheckoutPage
