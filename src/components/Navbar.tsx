"use client";


import Link from 'next/link';
import Image from 'next/image';
import styles from './Navbar.module.css';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaFacebookF, FaTwitter, FaLinkedinIn, FaYoutube, FaBars, FaTimes } from 'react-icons/fa';
import { useState } from 'react';

export default function Navbar() {
  const services = [
    { title: "Cloud Storage", path: "/cloud-storage" },
    { title: "System Administration", path: "/system-administration" },
    { title: "Infrastructure Management", path: "/infrastructure-management" },
    { title: "Server Maintenance", path: "/server-maintenance" },
    { title: "Network Monitoring & Security", path: "/network-monitoring-security" },
    { title: "Authentication", path: "/authentication" },
    { title: "Data Backup & Disaster Recovery", path: "/data-backup-disaster-recovery" },
    { title: "Data Migration", path: "/data-migration" },
    { title: "Microsoft Azure Cloud Consulting", path: "/azure-cloud-consulting" }
  ];

  const products = [
    { title: "Email Services", path: "/products/email-services" },
    { title: "Storage Solutions (On-premise/Cloud)", path: "/products/storage-solutions" },
    { title: "Software Licenses", path: "/products/software-licenses" },
    { title: "Network Devices (Wired / Wireless)", path: "/products/network-devices" },
    { title: "Antiviruses", path: "/products/antiviruses" }
  ];

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className={styles.navbarContainer}>
      {/* Left blue section */}
      <div className={styles.logoSection}>
        <div className={styles.logoContent}>
          <div className={styles.logoIcon}>
            <Link href="/">
              <Image
                src="/logo.png"
                alt="Momentum Logo"
                width={180}
                height={60}
                className={styles.momentumLogo}
                priority
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Toggle Button */}
      <button className={styles.mobileToggle} onClick={() => setIsMenuOpen(!isMenuOpen)}>
        {isMenuOpen ? <FaTimes /> : <FaBars />}
      </button>

      {/* Right section */}
      <div className={`${styles.rightSection} ${isMenuOpen ? styles.mobileOpen : ''}`}>
        {/* Top bar */}
        <div className={styles.topBar}>
          <div className={styles.contactInfo}>
            <a href="tel:+919910744922" className={styles.contactItem}>
              <FaPhoneAlt className={styles.icon} />
              <span>+91 9910744922</span>
            </a>
            <a href="mailto:info@momentumitservices.in" className={styles.contactItem}>
              <FaEnvelope className={styles.icon} />
              <span>info@momentumitservices.in</span>
            </a>
            <div className={styles.addressDropdownContainer}>
              <span className={styles.contactItem}>
                <FaMapMarkerAlt className={styles.icon} />
                <span>Our Offices</span>
              </span>
              <div className={styles.addressDropdownMenu}>
                <a 
                  href="https://www.google.com/maps/search/?api=1&query=Philip+Retreat,+Cunchelim,+St.+Jose+Vaddo+Mapusa+-+403507" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={styles.addressDropdownItem}
                >
                  <span className={styles.addressLabel}>Goa Head Office</span>
                  <span>F-9, 1st Floor, Philip Retreat, Cunchelim, St. Jose Vaddo Mapusa - 403507</span>
                </a>
                <a 
                  href="https://www.google.com/maps/search/?api=1&query=101+Pratap+Nagar,+Mayur+Vihar,+Phase+1,+Delhi+110091" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={styles.addressDropdownItem}
                >
                  <span className={styles.addressLabel}>Delhi Branch Office</span>
                  <span>101 Pratap Nagar, Mayur Vihar, Phase 1, Delhi 110091</span>
                </a>
              </div>
            </div>
          </div>
          <div className={styles.socialInfo}>

            <div className={styles.socialIcons}>
              <FaFacebookF className={styles.socialIcon} />
              <FaTwitter className={styles.socialIcon} />
              <FaLinkedinIn className={styles.socialIcon} />
              <FaYoutube className={styles.socialIcon} />
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className={styles.bottomBar}>
          <nav className={styles.navLinks}>
            <Link href="/" className={styles.navLink}>Home</Link>
            <Link href="/about" className={styles.navLink}>About Us</Link>

            <div className={styles.dropdownContainer}>
              <Link href="/services" className={styles.navLink}>
                Services
              </Link>
              <div className={styles.dropdownMenu}>
                {services.map((service, index) => (
                  <Link key={index} href={service.path} className={styles.dropdownItem}>
                    {service.title}
                  </Link>
                ))}
              </div>
            </div>

            <div className={styles.dropdownContainer}>
              <Link href="/products" className={styles.navLink}>
                Products
              </Link>
              <div className={styles.dropdownMenu}>
                {products.map((product, index) => (
                  <Link key={index} href={product.path} className={styles.dropdownItem}>
                    {product.title}
                  </Link>
                ))}
              </div>
            </div>

            <Link href="/contact" className={styles.navLink}>Contact Us</Link>
          </nav>

        </div>
      </div>
    </div>
  );
}
