"use client"
import { useNavigate } from "react-router-dom"
import { useDispatch } from "react-redux"
import { Formik, Form, Field, ErrorMessage } from "formik"
import * as Yup from "yup"
import { Container, Row, Col, Card, Button } from "react-bootstrap"
import { setUser, setError } from "../redux/slices/authSlice"
import { Link } from "react-router-dom"

const validationSchema = Yup.object({
  fullName: Yup.string().required("Full name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  phone: Yup.string()
    .matches(/^[0-9-+()]*$/, "Invalid phone number")
    .required("Phone is required"),
  password: Yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password"), null], "Passwords must match")
    .required("Confirm password is required"),
  agreedToTerms: Yup.boolean().oneOf([true], "You must agree to the terms"),
})

function RegisterPage() {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      const user = {
        id: Date.now(),
        fullName: values.fullName,
        email: values.email,
        phone: values.phone,
        createdAt: new Date().toISOString(),
      }
      dispatch(setUser(user))
      navigate("/dashboard")
    } catch (error) {
      dispatch(setError(error.message))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="bg-light py-5">
      <Container>
        <Row className="justify-content-center">
          <Col md={7}>
            <Card className="shadow">
              <Card.Body className="p-5">
                <h2 className="text-center text-primary mb-4">Create Your InsureHub Account</h2>
                <Formik
                  initialValues={{
                    fullName: "",
                    email: "",
                    phone: "",
                    password: "",
                    confirmPassword: "",
                    agreedToTerms: false,
                  }}
                  validationSchema={validationSchema}
                  onSubmit={handleSubmit}
                >
                  {({ isSubmitting, errors, touched, values }) => (
                    <Form>
                      <div className="mb-3">
                        <label htmlFor="fullName" className="form-label">
                          Full Name
                        </label>
                        <Field
                          as="input"
                          type="text"
                          className={`form-control ${touched.fullName && errors.fullName ? "is-invalid" : ""}`}
                          id="fullName"
                          name="fullName"
                          placeholder="John Doe"
                        />
                        <ErrorMessage name="fullName" component="div" className="invalid-feedback d-block" />
                      </div>

                      <div className="mb-3">
                        <label htmlFor="email" className="form-label">
                          Email Address
                        </label>
                        <Field
                          as="input"
                          type="email"
                          className={`form-control ${touched.email && errors.email ? "is-invalid" : ""}`}
                          id="email"
                          name="email"
                          placeholder="john@example.com"
                        />
                        <ErrorMessage name="email" component="div" className="invalid-feedback d-block" />
                      </div>

                      <div className="mb-3">
                        <label htmlFor="phone" className="form-label">
                          Phone Number
                        </label>
                        <Field
                          as="input"
                          type="text"
                          className={`form-control ${touched.phone && errors.phone ? "is-invalid" : ""}`}
                          id="phone"
                          name="phone"
                          placeholder="+1 (555) 123-4567"
                        />
                        <ErrorMessage name="phone" component="div" className="invalid-feedback d-block" />
                      </div>

                      <div className="mb-3">
                        <label htmlFor="password" className="form-label">
                          Password
                        </label>
                        <Field
                          as="input"
                          type="password"
                          className={`form-control ${touched.password && errors.password ? "is-invalid" : ""}`}
                          id="password"
                          name="password"
                          placeholder="At least 6 characters"
                        />
                        <ErrorMessage name="password" component="div" className="invalid-feedback d-block" />
                      </div>

                      <div className="mb-3">
                        <label htmlFor="confirmPassword" className="form-label">
                          Confirm Password
                        </label>
                        <Field
                          as="input"
                          type="password"
                          className={`form-control ${touched.confirmPassword && errors.confirmPassword ? "is-invalid" : ""}`}
                          id="confirmPassword"
                          name="confirmPassword"
                          placeholder="Confirm your password"
                        />
                        <ErrorMessage name="confirmPassword" component="div" className="invalid-feedback d-block" />
                      </div>

                      <div className="mb-3 form-check">
                        <Field
                          as="input"
                          type="checkbox"
                          className={`form-check-input ${touched.agreedToTerms && errors.agreedToTerms ? "is-invalid" : ""}`}
                          id="agreedToTerms"
                          name="agreedToTerms"
                        />
                        <label className="form-check-label" htmlFor="agreedToTerms">
                          I agree to the Terms and Conditions
                        </label>
                        <ErrorMessage name="agreedToTerms" component="div" className="invalid-feedback d-block" />
                      </div>

                      <Button type="submit" className="w-100 btn-primary" disabled={isSubmitting}>
                        {isSubmitting ? "Creating Account..." : "Create Account"}
                      </Button>
                    </Form>
                  )}
                </Formik>

                <hr className="my-4" />
                <p className="text-center">
                  Already have an account?{" "}
                  <Link to="/login" className="text-primary fw-bold">
                    Login here
                  </Link>
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default RegisterPage
