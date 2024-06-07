import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import FooterContactForm from "./FooterContactForm";

export default function Footer(props) {
  const footermenu = props.topmenudata;

  //get year code
  const dyear = new Date();
  let thisyear = dyear.getFullYear();

  const [isOpen, setIsOpen] = useState(false);

  // Function to toggle chat box visibility
  const toggleChatBox = () => {
    setIsOpen(!isOpen);
  };
  return (
    <div className="footerall-section">
      <div className="section footer-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-4">
              <div
                style={{
                  display: `block`,
                  width: `100%`,
                  position: `relative`,
                }}
              >
                <Image src="/images/logo.png" width={275} height={70} />
              </div>
              <p className="my-4">
                Ever documents ensures the easy and efficient management of
                large volumes of information and data within an organization by
                helping them to keep the data organized and accessible. This is
                of great help to the organization, in terms of quick reference
                and making decisions after learning specific information.
              </p>
              <Link href="/about-us">
                <a className="btn btn-primary btn-rounded">
                  Know more <i className="ms-2 fa fa-arrow-right"></i>
                </a>
              </Link>
              <div className="d-flex flex-row mt-4">
                <p className="footer-mail-h">Number:- </p>
                <p className="footer-mail-sub">+918113863000</p>
              </div>
              <div className="d-flex flex-row">
                <p className="footer-mail-h">Email:- </p>
                <p className="footer-mail-sub"> info@cloudxperte.com</p>
              </div>
            </div>
            <div className="offset-lg-1 col-lg-4">
              <h5 className="mb-4">
                <strong>Quick Link</strong>
              </h5>
              <ul className="footerlinks">
                {footermenu.data.menus.nodes[0].menuItems.nodes.map(
                  (menuitems) =>
                    menuitems.parentId === null && (
                      <li key={menuitems.menuItemId}>
                        {menuitems.childItems.nodes.length !== 0 ? (
                          <Link
                            href={menuitems.url.replace(
                              "https://wp.docsapplied.com/",
                              "/"
                            )}
                          >
                            <a>{menuitems.label}</a>
                          </Link>
                        ) : (
                          <Link
                            href={menuitems.url.replace(
                              "https://wp.docsapplied.com/",
                              "/"
                            )}
                          >
                            <a>{menuitems.label}</a>
                          </Link>
                        )}
                      </li>
                    )
                )}
              </ul>
              <h5 className="mt-5 mb-4">
                <strong>Follow us on</strong>
              </h5>
              <ul className="footer-socialmedialinks">
                <li>
                  <a
                    href="https://www.facebook.com/EverDocuments"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <i className="fab fa-facebook"></i>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/company/everdocuments/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <i className="fab fa-linkedin"></i>
                  </a>
                </li>
                <li>
                  <a
                    href="https://twitter.com/EverDocuments"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <i className="fab fa-twitter"></i>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.youtube.com/channel/UCZWMxvQa78xWAoC8022u_xg/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <i className="fab fa-youtube"></i>
                  </a>
                </li>
              </ul>
            </div>
            <div className="col-lg-3">
              <FooterContactForm />
            </div>
          </div>
        </div>
      </div>
      <div className="copyright">
        <div className="container">
          <div className="text-center">
            <p className="mb-0">
              Copyright &copy; {thisyear} Ever Documents, All rights reserved
              {/* - <Link href='privacy-policy'><a>Privacy Policy</a></Link> */}
              <br />
              Digital Marketing by{" "}
              <a
                href="https://www.jointviews.com/"
                target="_blank"
                rel="noreferrer"
              >
                Jointviews
              </a>
            </p>
          </div>
        </div>
      </div>
      <a href="#" className="back-top-btn">
        <i className="fa fa-arrow-up"></i>
      </a>
      {/* whatsapp footer */}

      {/* <div className="what-set">
        <a
          className="whatsapp-icon"
          href="https://api.whatsapp.com/send?phone=8113863000&text= Hi Docs Applied Team,"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fab fa-whatsapp whatsapp-img"></i>
        </a>
      </div> */}
      <div id="whatsapp-chat-widget" className="whatsapp-chat-widget">
        <div id="wa-widget-send-button" onClick={toggleChatBox}>
          <i className="fab fa-whatsapp wa-messenger-svg-whatsapp wh-svg-icon"></i>
        </div>
        {isOpen && (
          <div id="wa-chat-box" className="wa-chat-box show">
            <div className="wa-chat-box-header">
              <img
                className="wa-chat-box-brand bg-light"
                src="/images/docs-applied.svg"
              />
              <div className="wa-chat-box-brand-text">
                <div className="wa-chat-box-brand-name">Docs Applied</div>
                <div className="wa-chat-box-brand-subtitle">
                  appify your Business
                </div>
              </div>
              <div className="wa-chat-bubble-close-btn" onClick={toggleChatBox}>
                <i
                  className="fas fa-times closeicon"
                  style={{ display: "table-row", cursor: "pointer" }}
                ></i>
              </div>
            </div>

            <div className="wa-chat-box-content">
              <div className="wa-chat-box-content-chat">
                <div className="wa-chat-box-content-chat-brand">
                  Docs Applied
                </div>
                <div className="wa-chat-box-content-chat-welcome">
                  Hi there!
                  <br />
                  How can I help you today?
                </div>
              </div>
            </div>

            <div className="wa-chat-box-send">
              <a
                role="button"
                target="_blank"
                rel="noreferrer"
                href="https://api.whatsapp.com/send?phone=918113869000&amp;text=Hi, Docs Applied Team"
                title="WhatsApp"
                className="wa-chat-box-content-send-btn"
              >
                <i className="fab fa-whatsapp wa-chat-box-content-send-btn-icon"></i>
                <span className="wa-chat-box-content-send-btn-text">
                  Start Chat
                </span>
              </a>
            </div>
          </div>
        )}
      </div>
      {/* footer menu */}
      <div className="responsivefooter-menu">
        <ul>
          <li>
            <a href="tel:+918113863000">
              <i className="fa fa-phone rotate-icon"></i>
              <span>Call</span>
            </a>
          </li>
          <li>
            <a href="https://www.docsapplied.com/contact-us/">
              <i className="fa fa-envelope"></i>
              <span>Email</span>
            </a>
          </li>
          <li>
            <a href="https://calendly.com/cloudxperte">
              <i className="fas fa-desktop"></i>
              <span>Free Demo</span>
            </a>
          </li>
          <li>
            <a href="https://www.docsapplied.com/products/">
              <i className="fas fa-shopping-bag"></i>
              <span>Products</span>
            </a>
          </li>
          <li>
            <a href="https://www.youtube.com/channel/UCZWMxvQa78xWAoC8022u_xg">
              <i className="fas fa-images"></i>
              <span>Video</span>
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
