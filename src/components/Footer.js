import { Container, Row, Col } from "react-bootstrap";

import logo from "../assets/img/logo.svg";
import navIcon1 from "../assets/img/nav-icon1.svg";
import navIcon2 from "../assets/img/nav-icon2.svg";
import navIcon3 from "../assets/img/nav-icon3.svg";
import navIcon4 from "../assets/img/nav-icon4.svg";

export const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <Row className="align-items-center my-2">
          <Col xs={12} sm={6}>
            <a href="/" aria-label="Go to homepage">
              <img src={logo} alt="Anish Karki logo" />
            </a>
          </Col>

          <Col xs={12} sm={6} className="text-center text-sm-end">
            <div className="social-icon">
              <a
                href="https://www.linkedin.com/in/anish-karki-aaa926337/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <img src={navIcon1} alt="" />
              </a>

              <a
                href="https://www.facebook.com/anish.karki.0/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <img src={navIcon2} alt="" />
              </a>

              <a
                href="https://www.instagram.com/anish.karki.101/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <img src={navIcon3} alt="" />
              </a>

              <a
                href="https://github.com/Anishkarki10"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <img src={navIcon4} alt="" />
              </a>
            </div>

            <p>Copyright © 2026. All Rights Reserved.</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};