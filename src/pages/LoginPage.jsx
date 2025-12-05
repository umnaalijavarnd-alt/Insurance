"use client"
import { useNavigate } from "react-router-dom"
import { useDispatch } from "react-redux"
import { Formik, Form, Field, ErrorMessage } from "formik"
import * as Yup from "yup"
import { Container, Row, Col, Card, Button } from "react-bootstrap"
import { setUser, setError } from "../redux/slices/authSlice"
import { Link } from "react-router-dom"

const validationSchema = Yup.object({
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
})

function LoginPage() {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      const user = {
        id: Date.now(),
        email: values.email,
        name: values.email.split("@")[0],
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
          <Col md={6}>
            <Card className="shadow">
              <Card.Body className="p-5">
                <h2 className="text-center text-primary mb-4">Login to InsureHub</h2>
                <Formik
                  initialValues={{ email: "", password: "" }}
                  validationSchema={validationSchema}
                  onSubmit={handleSubmit}
                >
                  {({ isSubmitting, errors, touched }) => (
                    <Form>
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
                          placeholder="Enter your email"
                        />
                        <ErrorMessage name="email" component="div" className="invalid-feedback d-block" />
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
                          placeholder="Enter your password"
                        />
                        <ErrorMessage name="password" component="div" className="invalid-feedback d-block" />
                      </div>

                      <Button type="submit" className="w-100 btn-primary" disabled={isSubmitting}>
                        {isSubmitting ? "Logging in..." : "Login"}
                      </Button>
                    </Form>
                  )}
                </Formik>

                <hr className="my-4" />
                <p className="text-center">
                  Don't have an account?{" "}
                  <Link to="/register" className="text-primary fw-bold">
                    Sign up here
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

export default LoginPage
