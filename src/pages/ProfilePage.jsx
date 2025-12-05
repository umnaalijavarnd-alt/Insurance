"use client"

import { useState } from "react"
import { useSelector, useDispatch } from "react-redux"
import { Formik, Form, Field, ErrorMessage } from "formik"
import * as Yup from "yup"
import { Container, Row, Col, Card, Button, Tabs, Tab, Alert } from "react-bootstrap"
import { setUser } from "../redux/slices/authSlice"

const validationSchema = Yup.object({
  fullName: Yup.string().required("Full name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  phone: Yup.string()
    .matches(/^[0-9-+()]*$/, "Invalid phone number")
    .required("Phone is required"),
  address: Yup.string().required("Address is required"),
  city: Yup.string().required("City is required"),
  state: Yup.string().required("State is required"),
  zipCode: Yup.string().required("Zip code is required"),
})

function ProfilePage() {
  const { user } = useSelector((state) => state.auth)
  const { userPolicies } = useSelector((state) => state.policy)
  const dispatch = useDispatch()
  const [successMessage, setSuccessMessage] = useState("")

  const handleSubmit = (values, { setSubmitting }) => {
    try {
      const updatedUser = { ...user, ...values }
      dispatch(setUser(updatedUser))
      setSuccessMessage("Profile updated successfully!")
      setTimeout(() => setSuccessMessage(""), 3000)
    } catch (error) {
      console.error("Error updating profile:", error)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Container className="py-5">
      <Row className="mb-4">
        <Col>
          <h1 className="text-primary">My Profile</h1>
        </Col>
      </Row>

      {successMessage && <Alert variant="success">{successMessage}</Alert>}

      <Row>
        <Col lg={8}>
          <Card className="shadow">
            <Card.Body className="p-5">
              <Tabs defaultActiveKey="personal" id="profile-tabs">
                <Tab eventKey="personal" title="Personal Information">
                  <Formik
                    initialValues={{
                      fullName: user?.fullName || "",
                      email: user?.email || "",
                      phone: user?.phone || "",
                      address: user?.address || "",
                      city: user?.city || "",
                      state: user?.state || "",
                      zipCode: user?.zipCode || "",
                    }}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                  >
                    {({ isSubmitting, errors, touched }) => (
                      <Form className="mt-4">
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
                            <label htmlFor="email" className="form-label">
                              Email
                            </label>
                            <Field
                              as="input"
                              type="email"
                              className={`form-control ${touched.email && errors.email ? "is-invalid" : ""}`}
                              id="email"
                              name="email"
                            />
                            <ErrorMessage name="email" component="div" className="invalid-feedback d-block" />
                          </div>
                        </div>

                        <div className="row">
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

                        <h5 className="mt-4 mb-3">Address</h5>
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
                          {isSubmitting ? "Saving..." : "Save Changes"}
                        </Button>
                      </Form>
                    )}
                  </Formik>
                </Tab>

                <Tab eventKey="policies" title="Policy History">
                  <div className="mt-4">
                    {userPolicies.length > 0 ? (
                      <div className="table-responsive">
                        <table className="table table-hover">
                          <thead className="table-light">
                            <tr>
                              <th>Policy Name</th>
                              <th>Premium</th>
                              <th>Active Since</th>
                              <th>Expires</th>
                            </tr>
                          </thead>
                          <tbody>
                            {userPolicies.map((policy) => (
                              <tr key={policy.id}>
                                <td>{policy.name}</td>
                                <td>${policy.price}/month</td>
                                <td>{new Date(policy.startDate).toLocaleDateString()}</td>
                                <td>{new Date(policy.expiryDate).toLocaleDateString()}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <p className="text-muted">No policies yet. Start shopping!</p>
                    )}
                  </div>
                </Tab>
              </Tabs>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="shadow mb-4">
            <Card.Body>
              <h5 className="text-primary mb-3">Account Status</h5>
              <p>
                <strong>Member Since:</strong>
                <br />
                {user && new Date(user.createdAt).toLocaleDateString()}
              </p>
              <p>
                <strong>Active Policies:</strong>
                <br />
                {userPolicies.length}
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}

export default ProfilePage
