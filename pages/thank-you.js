import React from "react";
import Footer from "../components/Footer";
import Link from "next/link";

const thankyou = () => {
  return (
    <>
      <div className="banner-sectionfull-thank">
        <div className="container">
          <p className="Co-heading text-center mt-5">Thank you</p>
          <p className="Co-details text-center">
            We appreciate you taking the time. Our team will promptly reply to
            your inquiry.
          </p>
          <div className="d-inline-flex align-items-center mt-4">
            <Link href="/contact-us/">
              <a className="btn thank-back">
                <i className="fa fa-arrow-left mr-1" />
                <span className="ml-1 mt-2-thank">Back</span>
              </a>
            </Link>
          </div>
        </div>
      </div>
      {/* <Footer /> */}
    </>
  );
};

export default thankyou;
