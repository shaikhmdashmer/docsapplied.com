export default function handler(req, res) {
    console.log(req.body);
    require('dotenv').config()

    let nodemailer = require('nodemailer')
    const transporter = nodemailer.createTransport({
        port: 465,
        host: "smtp.gmail.com",
        auth: {
            user: 'noreply@cloudxperte.com',
            pass: process.env.password,
        },
        tls: {
            ciphers:'SSLv3'
        },
        secure: true,
    })
    const mailData = {
        from: 'noreply@cloudxperte.com',
        to: 'info@cloudxperte.com, narshad@cloudxperte.com',
        subject: `EverDocument Product Enquiry form submission - From - ${req.body.name}`,
        text: req.body.name + " | Sent from: " + req.body.email,
        html: `<p>Name: <strong>${req.body.name}</strong></p><hr />
        <p>Email: <strong>${req.body.email}</strong></p><hr />
        <p>Phone: <strong>${req.body.phoneField}</strong></p><hr />
        <p>Message: <strong>${req.body.comments}</strong></p>`
    }
    transporter.sendMail(mailData, function (err, info) {
        if (err)
            console.log(err)
        else
            console.log(info)
    })
    res.status(200)
}