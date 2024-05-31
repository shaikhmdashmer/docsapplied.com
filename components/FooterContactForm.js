import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Script from "next/script";
import { useRouter } from "next/router";
import PhoneInput from "react-phone-input-2";

export default function FooterContactForm() {
  const QuryUrl = useRouter();
  const router = useRouter();
  const UTM = router.query.utm_source;
  const liveUrl = QuryUrl.query.pageslug;

  const liveUrlinital = QuryUrl.pathname;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneField, setPhoneField] = useState("");
  const [message, setMessage] = useState("");

  const [getLoader, setLoader] = useState(false);
  const [userMsg, setuserMsg] = useState("");
  const [userLive, setLiveLocation] = useState();
  const [subject, setSubject] = useState();
  const [nameError, setNameError] = useState("");
  const nameRegex = /^[a-zA-Z\s]*$/; // Allows only letters and whitespace
  const [dropDownForm, setDropDown] = useState();
  const [dropDownList, setDropDownList] = useState("");

  // console.log("dropDownForm" ,dropDownForm);

  const [selectedOption, setSelectedOption] = useState("");

  const [otherInputVisible, setOtherInputVisible] = useState(false);
  const [otherInputValue, setOtherInputValue] = useState("");

  const handleSelectChange = (e) => {
    const value = e.target.value;
    setSelectedOption(value);
    if (value === "Other") {
      setOtherInputVisible(true);
    } else {
      setOtherInputVisible(false);
      setOtherInputValue(e.target.value);
    }
  };

  const handleOtherInputChange = (e) => {
    setOtherInputValue(e.target.value);
  };

  // dropdown
  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch("https://wp.redbytes.in/graphql", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            query: `
            query NewQuery {
              contactformdropdowns(first: 50) {
                nodes {
                  title
                  contacformdropdownredio {
                    contacformdropdownredio
                  }
                }
              }
            }
            `,
          }),
        });

        const responseData = await response.json();
        const fiterDRArray =
          responseData?.data?.contactformdropdowns?.nodes?.filter(
            (data) => data.title == "docsapplied.com"
          );
        console.log("fiterDRArray", fiterDRArray);
        setDropDown(fiterDRArray[0].contacformdropdownredio);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    }

    fetchData();
  }, []);

  //Form validation
  useEffect(() => {
    "use strict";
    var forms = document.querySelectorAll(".needs-validation");
    Array.prototype.slice.call(forms).forEach(function (form) {
      form.addEventListener(
        "submit",
        function (event) {
          if (!form.checkValidity()) {
            event.preventDefault();
            event.stopPropagation();
          } else {
            // console.log("Thanks for submission");
            document.querySelector(".formconfirm-msg").style.display = "block";
            document.querySelector(".formconfirm-msg").innerHTML = ""; // Clear the content
          }
          form.classList.add("was-validated");
        },
        false
      );
    });
  });

  useEffect(() => {
    fetch("https://api.testreveal.com:3013/api/get-client-location")
      .then((response) => response.json())
      .then((data) => {
        console.log("UserLocation", data);
        setLiveLocation(data);
      })
      .catch((error) => console.log(error));
  }, []);

  //Form function
  const handleSubmit3 = async (e) => {
    e.preventDefault();
    if (!name.match(nameRegex)) {
      setNameError("Please enter a valid name");
      return;
    } else {
      setNameError("");
    }

    setLoader(true);

    console.log("Sending");
    await fetch("https://phonebook.redbytes.in/api/create_email_inquiry/", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        user_name: name,
        user_mail: email,
        user_location: userLive ? userLive.city : "Na",
        page_location: liveUrl ? liveUrl : liveUrlinital,
        //country_code: userLive ? userLive.location.calling_code : "Na",
        country_name: userLive.country_name,
        user_mobile: phoneField,
        user_message: message,
        user_subject: subject,
        inquiry_through: UTM ? UTM : "No UTM",
        website_source: "Docsapplied",
        apikey: "7dac0fcac909b349",
      }),
    }).then((res) => {
      console.log("Response received");
      if (res.status === 200) {
        console.log("Response succeeded!");
        setuserMsg(
          "We appreciate you taking the time. Our team will promptly reply to your inquiry."
        );
        // setLoader(false);
        router.push("/thank-you"); // Replace "/next-page-url" with your actual next page URL
      } else {
        console.log("Something went wrong...please check");
        setLoader(false);
      }
    });
  };

  return (
    <>
      {/* contacus-section */}
      <div className="contacus-section">
        <h5 className="mb-4">
          <strong>Get in touch with Us</strong>
        </h5>
        <div className="contactform">
          <form
            onSubmit={(e) => {
              handleSubmit3(e);
            }}
            className="needs-validation"
            autoComplete="off"
            noValidate
          >
            <div className="row">
              <div className="col-lg-12">
                <div className="form-field has-validation">
                  <i className="fa fa-user"></i>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    aria-describedby="inputGroupPrepend"
                    onChange={(e) => {
                      setName(e.target.value);
                    }}
                    placeholder="Your Name"
                    required
                  />
                  <div className="invalid-feedback">Please type your Name</div>
                </div>
              </div>
              {nameError && (
                <p style={{ color: "red", fontSize: 12, textAlign: "left" }}>
                  {nameError}
                </p>
              )}
              <div className="col-lg-12">
                <div className="form-field has-validation">
                  <i className="fa fa-at"></i>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    aria-describedby="inputGroupPrepend"
                    onChange={(e) => {
                      setEmail(e.target.value);
                    }}
                    placeholder="Your Email"
                    required
                  />
                  <div className="invalid-feedback">
                    Please enter valid email address
                  </div>
                </div>
              </div>
              {/* <div className="col-lg-12">
                <div className="form-field has-validation">
                  <i className="fa fa-comment"></i>
                  <input
                    type="text"
                    id="text"
                    name="subject"
                    aria-describedby="inputGroupPrepend"
                    onChange={(e) => {
                      setSubject(e.target.value);
                    }}
                    placeholder="Your Subject"
                    required
                  />
                  <div className="invalid-feedback">
                    Please enter valid subject
                  </div>
                </div>
              </div> */}
              <div className="col-lg-12 mb-2">
                <div className="form-group my-2 has-validation">
                  <select
                    className="form-control form_bgnd"
                    onChange={handleSelectChange}
                  >
                    <option selected disabled>
                      Subject
                    </option>
                    {dropDownForm?.contacformdropdownredio.map(
                      (item, index) => (
                        <option key={index} value={item}>
                          {item}
                        </option>
                      )
                    )}
                  </select>

                  {otherInputVisible && (
                    <input
                      type="text"
                      className="form-control other-sbj form-group my-2 has-validation"
                      placeholder="Enter other subject"
                      value={otherInputValue}
                      onChange={handleOtherInputChange}
                    />
                  )}
                </div>
                <div className="invalid-feedback">
                  Please enter valid subject
                </div>
              </div>
              <div className="col-lg-12">
                <div className="form-field has-validation">
                  <i className="fa fa-phone"></i>
                  {/* <input
                    type="text"
                    id="phonefield"
                    name="phonefield"
                    aria-describedby="inputGroupPrepend"
                    onChange={(e) => {
                      setPhoneField(e.target.value);
                    }}
                    placeholder="Phone Number"
                    required
                  /> */}
                  <PhoneInput
                    country={
                      userLive ? userLive.country_code.toLowerCase() : ""
                    }
                    //  country={userLive ? userLive.location.country_code : 'IN'}
                    enableSearch={true}
                    type="text"
                    id="phonefield"
                    name="phonefield"
                    aria-describedby="inputGroupPrepend"
                    onChange={(e) => setPhoneField(e)}
                    placeholder="Phone Number"
                    required
                  />
                  <div className="invalid-feedback">Please enter phone no.</div>
                </div>
              </div>
              <div className="col-lg-12">
                <div className="form-field has-validation">
                  <i className="fa fa-comment"></i>
                  <textarea
                    rows="4"
                    id="comments"
                    name="comments"
                    aria-describedby="inputGroupPrepend"
                    onChange={(e) => {
                      setMessage(e.target.value);
                    }}
                    placeholder="Enter your message here..."
                    required
                  ></textarea>
                  <div className="invalid-feedback">
                    Please enter message field
                  </div>
                </div>
                <div className="formconfirm-msg" style={{ display: `none` }}>
                  <div
                    style={{
                      display: `inline-block`,
                      border: `solid 1px #ccc`,
                      padding: `10px`,
                      margin: `10px 0`,
                      fontWeight: `bold`,
                      boxShadow: `0 5px 20px rgba(0,0,0,0.1)`,
                    }}
                  >
                    Thanks for submission. We will get in touch with you soon.
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={getLoader}
                  className="btn btn-primary btn-rounded btn-lg"
                >
                  Submit <i className="fa fa-arrow-right"></i>
                </button>
                <br />
                {getLoader && <div className="loader"></div>}
                <strong className="text-center">{userMsg}</strong>
                <br />
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
