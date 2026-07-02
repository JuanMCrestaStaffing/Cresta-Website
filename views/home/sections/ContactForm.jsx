"use client";
import { useState, useRef } from "react";
import useIsMobile from "@/hooks/useIsMobile";

import Button from "@/components/Button";
import styles from "./ContactForm.module.scss";

export default function ContactForm() {
  const isMobile = useIsMobile(475);
  const srcImage = `/assets/home/contact/${
    isMobile ? "contact-us-mobile.png" : "contact-us.png"
  }`;

  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    phone: "",
    email: "",
    message: "",
    linkedinUrl: "",
    websiteUrl: "",
  });
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [popupVisible, setPopupVisible] = useState(false);
  const formRef = useRef(null);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") {
      setTermsAccepted(checked);
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const resetForm = () => {
    setFormData({
      fullName: "",
      companyName: "",
      phone: "",
      email: "",
      message: "",
      linkedinUrl: "",
      websiteUrl: "",
    });
    setTermsAccepted(false);
    formRef.current.reset();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formRef.current.checkValidity()) {
      formRef.current.reportValidity();
      return;
    }

    if (!emailRegex.test(formData.email)) {
      setErrorMessage("Please enter a valid email address.");
      setPopupVisible(true);
      setTimeout(() => setPopupVisible(false), 3000);
      return;
    }

    try {
      // Preparamos los datos EXACTAMENTE como los pide Web3Forms
      const payload = {
        access_key: "ef6505a5-b68c-4861-a9be-34b3a0b4049d",
        name: formData.fullName,
        company: formData.companyName,
        phone: formData.phone,
        email: formData.email,
        message: formData.message,
        linkedin: formData.linkedinUrl,
        website: formData.websiteUrl,
      };

      // Enviamos directamente a Web3Forms
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (result.success) {
        setErrorMessage("");
        resetForm();
        setPopupVisible(true);
        setTimeout(() => setPopupVisible(false), 3000);
      } else {
        setErrorMessage("There was an error submitting your form. Please try again.");
        setPopupVisible(true);
        setTimeout(() => setPopupVisible(false), 3000);
      }
    } catch (error) {
      console.error("Error submitting the form:", error);
      setErrorMessage("There was an error submitting your form. Please try again.");
      setPopupVisible(true);
      setTimeout(() => setPopupVisible(false), 3000);
    }
  };

  return (
    <section id="home-expert-consultation" className={styles.contact__section}>
      <img src={srcImage} alt="Contact Us Image" loading="lazy" />

      <div className={styles.contact__container}>
        <div className={styles.contact__text}>
          <h5 className={styles.contact__title}>Get in touch with us</h5>
          <p className={styles.contact__description}>
            Our dedicated team is here to provide you with the best service and support.
          </p>
        </div>

        {/* Quitamos los atributos action/method redundantes porque ahora fetch hace el trabajo */}
        <form ref={formRef} className={styles.contact__form} onSubmit={handleSubmit}>
          
          <div className={styles.contact__formGroup}>
            <label htmlFor="fullName">Full name</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.contact__formGroup}>
            <label htmlFor="companyName">Company name</label>
            <input
              type="text"
              id="companyName"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.contact__formGroup}>
            <label htmlFor="phone">Phone number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.contact__formGroup}>
            <label htmlFor="email">E-mail</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.contact__formGroup}>
            <label htmlFor="message">Tell us how we can help</label>
            <textarea
              id="message"
              rows={4}
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <div className={styles.contact__formGroup}>
            <label htmlFor="linkedinUrl">LinkedIn URL (optional)</label>
            <input
              type="url"
              id="linkedinUrl"
              name="linkedinUrl"
              value={formData.linkedinUrl}
              onChange={handleChange}
              placeholder="https://www.linkedin.com/in/your-profile"
            />
          </div>

          <div className={styles.contact__formGroup}>
            <label htmlFor="websiteUrl">Website URL (optional)</label>
            <input
              type="url"
              id="websiteUrl"
              name="websiteUrl"
              value={formData.websiteUrl}
              onChange={handleChange}
              placeholder="https://www.example.com"
            />
          </div>

          <div className={styles.contact__submit}>
            <div className={styles.contact__terms}>
              <input
                type="checkbox"
                id="terms"
                name="terms"
                onChange={handleChange}
                required
              />
              <label htmlFor="terms">I agree to the Privacy Policy</label>
            </div>

            <Button
              variant="secondary"
              type="submit"
              style={{ fontSize: isMobile ? "0.75rem" : "1.125rem" }}
              disabled={!termsAccepted}
            >
              Submit
            </Button>
          </div>
        </form>
      </div>

      {/* Popup Notification */}
      {popupVisible && (
        <div className={`${styles.popup} ${errorMessage ? styles.error : ""}`}>
          <p>
            {errorMessage
              ? errorMessage
              : "Form submitted successfully! Our team will be in touch with you soon."}
          </p>
        </div>
      )}
    </section>
  );
}