import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Script from "next/script";
import { useRouter } from "next/router";
import PhoneInput from "react-phone-input-2";

export default function ContactPageFormSection() {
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
  const [getSubject, setSubject] = useState();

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
    const fetchLocation = async () => {
      try {
        // Fetch IP address
        const ipResponse = await fetch('https://api.ipify.org?format=json');
        const ipData = await ipResponse.json();

        // Fetch location data using the IP address
        const response = await fetch(`https://api.ipstack.com/${ipData.ip}?access_key=82ef51789ae7b253f10d71b6885bade5`);
        const userIP = await response.json();

        // Update state with location data
        setLiveLocation(userIP);
      } catch (error) {
        console.error(error);
      }
    };

    fetchLocation();
  }, [])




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
    setuserMsg("Loading......")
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
        user_subject:  `${selectedOption,otherInputValue}`,
        inquiry_through: UTM ? UTM : "contact_form_btn",
        website_source: "docsapplied.com",
        apikey: "7dac0fcac909b349",
      }),
    }).then((res) => {
      console.log("Response received");
      if (res.status === 200) {
        mailFunction()
        
      } else {
        console.log("Something went wrong...please check");
        setLoader(false);
      }
    });
  };



  const mailFunction = async () => {
    const requestData = {
      name: name,
      email: email,
      pageURL: "docsapplied.com",
    };

    try {
      const response = await fetch('https://costcalculator.redbytes.in:3012/send-feedback-mail', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestData),
      });

      const result = await response.json();
      setuserMsg("Check You Email");
      router.push("/thank-you"); 
      // console.log('Success:', result);
    } catch (error) {
      console.error('Error:', error);
    }
  };




  return (
    <>
      {/* contacus-section */}
      <div className="mt-5 contacus-section">
        <h6 className="mb-4">
          Please submit the form and our representative will get back to you.
        </h6>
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
              <div className="col-lg-4">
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
              <div className="col-lg-4">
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

              <div className="col-lg-4">
                <div className="form-field has-validation">
                  <i className="fa fa-phone"></i>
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
                
                <button
                  type="submit"
                  disabled={getLoader}
                  className="btn btn-primary btn-rounded btn-lg"
                >
                  Submit <i className="fa fa-arrow-right"></i>
                </button>
                <br />
                {getLoader && <div className="loader"></div>}
                <strong className="text-center user-msg">{userMsg}</strong>
                <br />
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
