import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Script from 'next/script';

export default function ContactPageFormSection() {

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phoneField, setPhoneField] = useState('');
    const [comments, setMessage] = useState('');
    const [userLive , setLiveLocation] = useState();

    //Form validation
    useEffect(() => {
        'use strict'
        var forms = document.querySelectorAll('.needs-validation')
        Array.prototype.slice.call(forms)
            .forEach(function (form) {
                form.addEventListener('submit', function (event) {
                    if (!form.checkValidity()) {
                        event.preventDefault()
                        event.stopPropagation()
                    }
                    else {
                        // console.log("Thanks for submission");
                        document.querySelector(".formconfirm-msg").style.display = "block";
                    }
                    form.classList.add('was-validated')
                }, false)
            });
    });

    useEffect(() => {
        fetch('https://api.testreveal.com:3013/api/get-client-location')
          .then(response => response.json())
          .then(data => {
            console.log("UserLocation" , data)
            setLiveLocation(data)
          })
          .catch(error => console.log(error))
      }, []);

    //Form function
    const handleSubmit = async (e) => {
        e.preventDefault()
        console.log('Sending')
        let data = {
            name,
            email,
            phoneField,
            comments
        }
        await fetch('/api/contactmailerform', {
            method: 'POST',
            headers: {
                'Accept': 'application/json, text/plain, */*',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        }).then((res) => {
            console.log('Response received')
            if (res.status === 200) {
                console.log('Response succeeded!')
            } else {
                console.log('Something went wrong...please check')
            }
        })

        await fetch('https://admin.officecaller.com/api/leads/website_lead/', {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                "title": "Lead from Docsapplied website",
                "first_name": name,
                "email": email,
                "phone": phoneField,
                "city": "Not Available, Not Available",
                "state": "",
                "country": "Not Available",
                "address_line": "",
                "latitude": "", "longitude": "",
                "contact_lead": "Lead from Docsapplied website",
                "app_category": "No Category",
                "category_text": "Lead from Docsapplied website",
                "app_platform": "Lead from Docsapplied website",
                "cross_platfrom_status": "NA",
                "which_cross_platform": "NA",
                "grand_cost": "",
                // "enq_date": enq_date,
                "favourite": "",
                "enq_through": "FM site contact page",
                "enq_from": "FM site contact page",
                "enquiryfrom": "Lead from Docsapplied website",
                "country_code": "Not Available",
                "choosen_approach": "NA",
                "choosen_devices": "NA",
                "choosen_screen_count": 0,
                "choosen_login_methods": ['Lead from Docsapplied website'],
                // "choosen_features": ['Lead from Docsapplied website'],
                // "choosen_features": [userLive.country_name , userLive.region_name , userLive.city , userLive.country_code , userLive.time_zone.current_time , userLive.currency.name , userLive.isp , userLive.latitude , userLive.longitude ],
                "choosen_features": userLive ? [userLive?.country_name , userLive?.region_name , userLive?.city , userLive?.country_code , userLive?.time_zone?.current_time , userLive?.currency.name , userLive?.isp , userLive?.latitude , userLive?.longitude ] : [],
                "choosen_language": "NA",
                "choosen_admin": "NA ",
                "admin_efforts": 0,
                "choosen_webapp": "NA",
                "secondary_app": "NA",
                "screen_efforts": 0,
                "webservices": 0,
                "webapp_efforts": 0,
                "ios_efforts": 0,
                "android_efforts": 0,
                "crossplatform_efforts": 0,
                "secondary_app_efforts": 0,
                "features_efforts": 0,
                "database_efforts": 0,
                "grand_total_efforts": 0,
                "approx_cost": "NA",
                "timeline_month": "NA",
                "user_comment": comments,
                // "mail_date": enq_date,
                "apikey": "7dac0fcac909b349"
            })
        }).then((res) => {
            console.log('Response received')
            if (res.status === 200) {
                console.log('Response succeeded!');
            } else {
                console.log('Something went wrong...please check')
            }
        })


    }

    return (
        <>
            {/* contacus-section */}
            <div className='mt-5 contacus-section'>
                <h6 className='mb-4'>
                    Please submit the form and our representative will get back to you.
                </h6>
                <div className='contactform'>
                    <form onSubmit={(e) => { handleSubmit(e) }} className="needs-validation" autoComplete="off" noValidate>
                        <div className='row'>
                            <div className='col-lg-4'>
                                <div className='form-field has-validation'>
                                    <i className='fa fa-user'></i>
                                    <input type='text' id="name" name="name" aria-describedby="inputGroupPrepend" onChange={(e) => { setName(e.target.value) }} placeholder='Your Name' required />
                                    <div className="invalid-feedback">
                                        Please type your Name
                                    </div>
                                </div>
                            </div>
                            <div className='col-lg-4'>
                                <div className='form-field has-validation'>
                                    <i className='fa fa-at'></i>
                                    <input type='email' id="email" name="email" aria-describedby="inputGroupPrepend" onChange={(e) => { setEmail(e.target.value) }} placeholder='Your Email' required />
                                    <div className="invalid-feedback">
                                        Please enter valid email address
                                    </div>
                                </div>
                            </div>
                            <div className='col-lg-4'>
                                <div className='form-field has-validation'>
                                    <i className='fa fa-phone'></i>
                                    <input type='text' id="phonefield" name="phonefield" aria-describedby="inputGroupPrepend" onChange={(e) => { setPhoneField(e.target.value) }} placeholder='Phone Number' required />
                                    <div className="invalid-feedback">
                                        Please enter phone no.
                                    </div>
                                </div>                                            
                            </div>
                            <div className='col-lg-12'>
                                <div className='form-field has-validation'>
                                    <i className='fa fa-comment'></i>
                                    <textarea rows='4' id="comments" name="comments" aria-describedby="inputGroupPrepend" onChange={(e) => { setMessage(e.target.value) }} placeholder='Enter your message here...' required></textarea>
                                    <div className="invalid-feedback">
                                        Please enter message field
                                    </div>
                                </div>
                                <div className='formconfirm-msg' style={{ display: `none` }}>
                                    <div style={{ display: `inline-block`, border: `solid 1px #ccc`, padding: `10px`, margin: `10px 0`, fontWeight: `bold`, boxShadow: `0 5px 20px rgba(0,0,0,0.1)` }}>
                                        Thanks for submission. We will get in touch with you soon.
                                    </div>
                                </div>
                                <button type='submit' className='btn btn-primary btn-rounded btn-lg'>Submit <i className='fa fa-arrow-right'></i></button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}
