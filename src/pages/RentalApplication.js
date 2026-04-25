import React, { useState } from "react";
import { Modal, Button, Form, Container, Row, Col } from "react-bootstrap";

export default function RentalApplication() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    moveInDate: "",
    leaseTerm: "",
    notes: "",
  });

  const [errors, setErrors] = useState({});
  const [showModal, setShowModal] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[6-9]\d{9}$/;

    if (!form.fullName.trim()) newErrors.fullName = "Name is required";
    if (!form.email.trim() || !emailRegex.test(form.email))
      newErrors.email = "Valid email is required";
    if (!form.phone.trim() || !phoneRegex.test(form.phone))
      newErrors.phone = "Valid 10-digit Indian phone number is required";
    if (!form.address.trim()) newErrors.address = "Current address is required";
    if (!form.moveInDate) newErrors.moveInDate = "Move-in date is required";
    if (!form.leaseTerm) newErrors.leaseTerm = "Lease duration is required";

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length === 0) {
      setErrors({});
      setShowModal(true);
    } else {
      setErrors(validationErrors);
    }
  };

  const handleModalClose = () => {
    setShowModal(false);
    setForm({
      fullName: "",
      email: "",
      phone: "",
      address: "",
      moveInDate: "",
      leaseTerm: "",
      notes: "",
    });
    setErrors({});
  };

  return (
    <>
      <header
        style={{
          backgroundColor: "#00796b",
          color: "#e0f2f1",
          padding: "2rem 1rem",
          textAlign: "center",
          boxShadow: "0 3px 6px rgba(0,0,0,0.15)",
          fontFamily: "'Rubik', sans-serif",
        }}
      >
        <h1 style={{ margin: 0, fontWeight: 700, fontSize: "2.5rem" }}>Rental Application</h1>
        <p>Apply now to secure your new home!</p>
      </header>

      <Container style={{ maxWidth: 700, marginTop: "1.5rem", marginBottom: "2rem" }}>
        <h2 className="text-center mb-4" style={{ fontFamily: "'Rubik', sans-serif", fontWeight: 700, color: "#004d40" }}>
          Application Form
        </h2>

        <Form noValidate onSubmit={handleSubmit}>
          <fieldset>
            <legend><strong>Personal Information</strong></legend>

            <Row>
              <Col md={6}>
                <Form.Group controlId="fullName">
                  <Form.Label>Full Name *</Form.Label>
                  <Form.Control
                    type="text"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={form.fullName}
                    onChange={handleChange}
                    isInvalid={!!errors.fullName}
                    required
                  />
                  <Form.Control.Feedback type="invalid">{errors.fullName}</Form.Control.Feedback>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group controlId="email">
                  <Form.Label>Email Address *</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    isInvalid={!!errors.email}
                    required
                  />
                  <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group controlId="phone">
                  <Form.Label>Phone Number *</Form.Label>
                  <Form.Control
                    type="tel"
                    name="phone"
                    placeholder="9876543210"
                    value={form.phone}
                    onChange={handleChange}
                    isInvalid={!!errors.phone}
                    required
                  />
                  <Form.Control.Feedback type="invalid">{errors.phone}</Form.Control.Feedback>
                </Form.Group>
              </Col>
            </Row>
          </fieldset>

          <fieldset style={{ marginTop: "2rem" }}>
            <legend><strong>Rental History</strong></legend>
            <Form.Group controlId="address">
              <Form.Label>Current Address *</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="address"
                placeholder="Where do you currently live?"
                value={form.address}
                onChange={handleChange}
                isInvalid={!!errors.address}
                required
              />
              <Form.Control.Feedback type="invalid">{errors.address}</Form.Control.Feedback>
            </Form.Group>
          </fieldset>

          <fieldset style={{ marginTop: "2rem" }}>
            <legend><strong>Rental Preferences</strong></legend>

            <Form.Group controlId="moveInDate">
              <Form.Label>Desired Move-In Date *</Form.Label>
              <Form.Control
                type="date"
                name="moveInDate"
                value={form.moveInDate}
                onChange={handleChange}
                isInvalid={!!errors.moveInDate}
                required
              />
              <Form.Control.Feedback type="invalid">{errors.moveInDate}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group controlId="leaseTerm">
              <Form.Label>Preferred Lease Term *</Form.Label>
              <Form.Control
                as="select"
                name="leaseTerm"
                value={form.leaseTerm}
                onChange={handleChange}
                isInvalid={!!errors.leaseTerm}
                required
              >
                <option value="" disabled>Select duration</option>
                <option value="6 months">6 months</option>
                <option value="1 year">1 year</option>
                <option value="2 years">2 years</option>
                <option value="More than 2 years">More than 2 years</option>
              </Form.Control>
              <Form.Control.Feedback type="invalid">{errors.leaseTerm}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group controlId="notes">
              <Form.Label>Additional Information</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="notes"
                placeholder="Any other details or requests?"
                value={form.notes}
                onChange={handleChange}
              />
            </Form.Group>
          </fieldset>

          <Button type="submit" variant="primary" className="mt-4 w-100">
            Submit Application
          </Button>
        </Form>
      </Container>

      <footer
        style={{
          backgroundColor: "#00796b",
          color: "#e0f2f1",
          textAlign: "center",
          padding: "1rem",
          fontWeight: 600,
          letterSpacing: "1px",
          fontFamily: "'Rubik', sans-serif",
          marginTop: "2rem",
        }}
      >
        &copy; Thank you for your interest!
      </footer>

      <Modal show={showModal} onHide={handleModalClose} centered>
        <Modal.Header closeButton className="bg-success text-white">
          <Modal.Title>Application Submitted</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p className="text-success font-weight-bold">Thank you for your application.</p>
          <p><strong>Name:</strong> {form.fullName}</p>
          <p><strong>Email:</strong> {form.email}</p>
          <p><strong>Phone:</strong> {form.phone}</p>
          <p><strong>Current Address:</strong> {form.address}</p>
          <p><strong>Desired Move-In Date:</strong> {form.moveInDate}</p>
          <p><strong>Lease Term:</strong> {form.leaseTerm}</p>
          <p><strong>Additional Info:</strong> {form.notes || "N/A"}</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="success" onClick={handleModalClose}>
            OK
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
