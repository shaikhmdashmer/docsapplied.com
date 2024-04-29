import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Script from 'next/script';

export default function ProductsPageForm() {

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phoneField, setPhoneField] = useState('');
    const [comments, setMessage] = useState('');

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
        await fetch('/api/productmailerform', {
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
    }

    return (
        <>
            {/* contacus-section */}
            <div className='contacus-section'>
                <div className='contactform'>
                    <h6 className='text-center mb-2'>
                        <strong>Share your requirements</strong>
                    </h6>
                    <form onSubmit={(e) => { handleSubmit(e) }} className="needs-validation" autoComplete="off" noValidate>
                        <div className='row'>
                            <div className='col-lg-12'>
                                <div className='form-field has-validation'>
                                    <i className='fa fa-user'></i>
                                    <input type='text' id="name" name="name" aria-describedby="inputGroupPrepend" onChange={(e) => { setName(e.target.value) }} placeholder='Your Name' required />
                                    <div className="invalid-feedback">
                                        Please type your Name
                                    </div>
                                </div>
                            </div>
                            <div className='col-lg-12'>
                                <div className='form-field has-validation'>
                                    <i className='fa fa-at'></i>
                                    <input type='email' id="email" name="email" aria-describedby="inputGroupPrepend" onChange={(e) => { setEmail(e.target.value) }} placeholder='Your Email' required />
                                    <div className="invalid-feedback">
                                        Please enter valid email address
                                    </div>
                                </div>
                            </div>
                            <div className='col-lg-12'>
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
                                <div className='text-center'>
                                    <button type='submit' className='btn btn-primary btn-rounded btn-lg'>Send Message <i className='fa fa-arrow-right'></i></button>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}
