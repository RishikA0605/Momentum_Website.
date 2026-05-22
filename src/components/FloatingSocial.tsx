"use client";

import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";

export default function FloatingSocial() {
  return (
    <div
      style={{
        position: "fixed",
        right: "15px",
        top: "50%",
        transform: "translateY(-50%)",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        zIndex: 9999,
      }}
    >
      <a
        href="https://facebook.com"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          width: "45px",
          height: "45px",
          backgroundColor: "#1877F2",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          fontSize: "20px",
          borderRadius: "50%",
          transition: "transform 0.3s ease, box-shadow 0.3s ease",
          boxShadow: "0 4px 12px rgba(24, 119, 242, 0.4)",
        }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.15)"; e.currentTarget.style.boxShadow = "0 6px 20px rgba(24, 119, 242, 0.6)"; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 4px 12px rgba(24, 119, 242, 0.4)"; }}
      >
        <FaFacebookF />
      </a>

      <a
        href="https://instagram.com"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          width: "45px",
          height: "45px",
          background: "linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          fontSize: "20px",
          borderRadius: "50%",
          transition: "transform 0.3s ease, box-shadow 0.3s ease",
          boxShadow: "0 4px 12px rgba(220, 39, 67, 0.4)",
        }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.15)"; e.currentTarget.style.boxShadow = "0 6px 20px rgba(220, 39, 67, 0.6)"; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 4px 12px rgba(220, 39, 67, 0.4)"; }}
      >
        <FaInstagram />
      </a>

      <a
        href="https://linkedin.com"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          width: "45px",
          height: "45px",
          backgroundColor: "#0A66C2",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          fontSize: "20px",
          borderRadius: "50%",
          transition: "transform 0.3s ease, box-shadow 0.3s ease",
          boxShadow: "0 4px 12px rgba(10, 102, 194, 0.4)",
        }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.15)"; e.currentTarget.style.boxShadow = "0 6px 20px rgba(10, 102, 194, 0.6)"; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 4px 12px rgba(10, 102, 194, 0.4)"; }}
      >
        <FaLinkedinIn />
      </a>

      <a
        href="https://wa.me/919910744922"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          width: "45px",
          height: "45px",
          backgroundColor: "#25D366",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          fontSize: "20px",
          borderRadius: "50%",
          transition: "transform 0.3s ease, box-shadow 0.3s ease",
          boxShadow: "0 4px 12px rgba(37, 211, 102, 0.4)",
        }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.15)"; e.currentTarget.style.boxShadow = "0 6px 20px rgba(37, 211, 102, 0.6)"; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 4px 12px rgba(37, 211, 102, 0.4)"; }}
      >
        <FaWhatsapp />
      </a>
    </div>
  );
}
