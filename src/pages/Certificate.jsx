import React, { useState, useEffect, useRef } from "react";
import toast, { Toaster } from "react-hot-toast";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCertificate,
  faAward,
  faCheckCircle,
  faPrint,
  faArrowLeft
} from "@fortawesome/free-solid-svg-icons";
import student1 from "../assets/student1.jpg";
import student2 from "../assets/student2.jpg";
import student3 from "../assets/student3.jpg";
import sailor1 from "../assets/sailor1.JPG";
import sailor2 from "../assets/sailor2.JPG";
import sailor3 from "../assets/sailor3.JPG";
import logoImg from "../assets/sailor-color-logo.png";
import "./style/style.css";

const heroBgImages = [student1, student2, student3, sailor1, sailor2, sailor3];

const Certificate = () => {
  const [currentBgIndex, setCurrentBgIndex] = useState(0);
  const sectionRef = useRef(null);

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    studentClass: "",
    schoolName: "",
    visitCode: "",
    address: ""
  });

  const [isGenerated, setIsGenerated] = useState(false);

  // Background image rotation matching other pages
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBgIndex((prev) => (prev + 1) % heroBgImages.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // Intersection Observer for scroll reveal animations
  useEffect(() => {
    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate__animated", "animate__fadeInUp");
          entry.target.classList.remove("scroll-reveal");
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, { threshold: 0.1 });

    if (sectionRef.current) {
      const revealElements = sectionRef.current.querySelectorAll(".scroll-reveal");
      revealElements.forEach((el) => observer.observe(el));
    }

    return () => observer.disconnect();
  }, [isGenerated]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName.trim()) {
      toast.error("Full Name is required.");
      return;
    }
    if (!formData.phone.trim()) {
      toast.error("Phone Number is required.");
      return;
    }
    if (!formData.studentClass.trim()) {
      toast.error("Class is required.");
      return;
    }
    if (!formData.schoolName.trim()) {
      toast.error("School Name is required.");
      return;
    }
    if (!formData.visitCode.trim()) {
      toast.error("Visit Code is required.");
      return;
    }
    if (!formData.address.trim()) {
      toast.error("Address is required.");
      return;
    }

    setIsGenerated(true);
    toast.success("E-Certificate generated successfully!");
  };

  const handlePrint = () => {
    window.print();
  };

  const handleReset = () => {
    setIsGenerated(false);
  };

  return (
    <div className="certificate-page-wrapper" ref={sectionRef}>
      <Toaster position="top-center" reverseOrder={false} containerStyle={{ zIndex: 999999 }} />

      {/* HERO SECTION WITH FORM & BACKGROUND SLIDESHOW */}
      <section className="certificate-hero-section">
        {/* Background Slideshow */}
        <div className="certificate-hero-bg-wrapper">
          {heroBgImages.map((img, index) => (
            <div
              key={index}
              className={`certificate-hero-bg-slide ${index === currentBgIndex ? "active" : ""}`}
              style={{ backgroundImage: `url(${img})` }}
            />
          ))}
        </div>
        <div className="certificate-hero-overlay" />

        <div className="certificate-hero-container">
          {/* Left Details */}
          <div className="certificate-hero-left scroll-reveal">
            <div className="certificate-badge-pill">
              <FontAwesomeIcon icon={faCertificate} className="badge-cert-icon" />
              <span>OFFICIAL VERIFICATION PORTAL</span>
            </div>

            <h1 className="certificate-hero-title">
              E-Certificate <span className="highlight-text">Portal</span>
            </h1>

            <p className="certificate-hero-description">
              Enter your details to generate your participation certificate. Verify your institutional participation code and instantly download your verified digital certificate.
            </p>

            {/* Quick Highlights */}
            <div className="certificate-highlights-list">
              <div className="cert-highlight-item">
                <FontAwesomeIcon icon={faCheckCircle} className="check-icon" />
                <span>Instant Digital Verification</span>
              </div>
              <div className="cert-highlight-item">
                <FontAwesomeIcon icon={faCheckCircle} className="check-icon" />
                <span>Official Sailors Academy Certification</span>
              </div>
              <div className="cert-highlight-item">
                <FontAwesomeIcon icon={faCheckCircle} className="check-icon" />
                <span>Downloadable & Printable High-Res Certificate</span>
              </div>
            </div>
          </div>

          {/* Right Form Card / Generated Preview */}
          <div className="certificate-hero-right scroll-reveal">
            {!isGenerated ? (
              <div className="hero-form-card certificate-form-card">
                <h2 className="form-title">E-Certificate Portal</h2>
                <p className="form-subtitle">
                  Enter your details to generate your participation certificate
                </p>

                <form onSubmit={handleSubmit} className="admission-form certificate-form">
                  {/* Full Name & Phone Row */}
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="fullName">
                        Full Name <span style={{ color: "#ff1111" }}>*</span>
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        placeholder="Enter your full name"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="phone">
                        Phone <span style={{ color: "#ff1111" }}>*</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        placeholder="Enter phone number"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  {/* Class & School Name Row */}
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="studentClass">
                        Class <span style={{ color: "#ff1111" }}>*</span>
                      </label>
                      <input
                        type="text"
                        id="studentClass"
                        name="studentClass"
                        placeholder="e.g. 10th, 12th, B.Tech"
                        value={formData.studentClass}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="schoolName">
                        School Name <span style={{ color: "#ff1111" }}>*</span>
                      </label>
                      <input
                        type="text"
                        id="schoolName"
                        name="schoolName"
                        placeholder="Enter school name"
                        value={formData.schoolName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  {/* Visit Code */}
                  <div className="form-group">
                    <label htmlFor="visitCode">
                      Visit Code <span style={{ color: "#ff1111" }}>*</span>
                    </label>
                    <input
                      type="text"
                      id="visitCode"
                      name="visitCode"
                      placeholder="Enter visit code"
                      value={formData.visitCode}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Address (textarea) */}
                  <div className="form-group">
                    <label htmlFor="address">
                      Address <span style={{ color: "#ff1111" }}>*</span>
                    </label>
                    <textarea
                      id="address"
                      name="address"
                      placeholder="Enter your address"
                      value={formData.address}
                      onChange={handleChange}
                      rows={3}
                      required
                      className="certificate-textarea"
                    />
                  </div>

                  {/* Generate Certificate Button */}
                  <button type="submit" className="form-submit-btn btn-effect cert-submit-btn">
                    <FontAwesomeIcon icon={faAward} style={{ marginRight: "8px" }} />
                    Generate Certificate
                  </button>

                  <div className="form-footer-note">
                    Verified Digital Certificate • Instant Download
                  </div>
                </form>
              </div>
            ) : (
              /* GENERATED CERTIFICATE PREVIEW CARD */
              <div className="certificate-preview-card printable-area">
                <div className="cert-border-frame">
                  <div className="cert-header">
                    <img src={logoImg} alt="Sailors Academy Logo" className="cert-logo" />
                    <div className="cert-seal-badge">
                      <FontAwesomeIcon icon={faAward} />
                      <span>VERIFIED</span>
                    </div>
                  </div>

                  <h3 className="cert-title-main">CERTIFICATE OF PARTICIPATION</h3>
                  <p className="cert-subtext-main">PROUDLY PRESENTED TO</p>

                  <h2 className="cert-recipient-name">{formData.fullName}</h2>

                  <p className="cert-body-text">
                    For active participation in the educational workshop & career seminar conducted by Sailors Academy for students of{" "}
                    <strong>{formData.schoolName}</strong> (Class {formData.studentClass}).
                  </p>

                  <div className="cert-meta-grid">
                    <div className="cert-meta-item">
                      <span className="meta-label">Visit Code:</span>
                      <span className="meta-val">{formData.visitCode}</span>
                    </div>
                    <div className="cert-meta-item">
                      <span className="meta-label">Phone:</span>
                      <span className="meta-val">{formData.phone}</span>
                    </div>
                    <div className="cert-meta-item">
                      <span className="meta-label">Date Issued:</span>
                      <span className="meta-val">
                        {new Date().toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric"
                        })}
                      </span>
                    </div>
                  </div>

                  <div className="cert-signatures">
                    <div className="sig-block">
                      <div className="sig-line" />
                      <span>Program Director</span>
                    </div>
                    <div className="sig-block">
                      <div className="sig-line" />
                      <span>Sailors Academy Authority</span>
                    </div>
                  </div>
                </div>

                {/* Print & Reset Buttons */}
                <div className="cert-actions-bar no-print">
                  <button type="button" className="cert-action-btn print-btn btn-effect" onClick={handlePrint}>
                    <FontAwesomeIcon icon={faPrint} />
                    <span>Print / Save PDF</span>
                  </button>
                  <button type="button" className="cert-action-btn reset-btn" onClick={handleReset}>
                    <FontAwesomeIcon icon={faArrowLeft} />
                    <span>Edit Details</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Certificate;
