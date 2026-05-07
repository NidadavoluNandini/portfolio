import Contact from '../models/Contact.js'
import nodemailer from 'nodemailer'
import { validationResult } from 'express-validator'
import mongoose from 'mongoose'

const createTransporter = () => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    throw new Error('Missing EMAIL_USER or EMAIL_PASS environment variables')
  }

  return nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  })
}

export const submitContact = async (req, res) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(400).json({
      error: 'Validation failed',
      errors: errors.array(),
    })
  }

  const { name, email, message } = req.body

  console.log('Contact request received:', { name, email })

  try {
    // Save to DB only when MongoDB is connected locally or in production
    if (mongoose.connection.readyState === 1) {
      const contact = new Contact({ name, email, message })
      await contact.save()
      console.log('Contact saved to MongoDB')
    }

    const transporter = createTransporter()
    console.log('Verifying SMTP transporter...')
    await transporter.verify()
    console.log('SMTP transporter verified')

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.NOTIFY_EMAIL || process.env.EMAIL_USER,
      subject: `New contact from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      replyTo: email,
    }

    console.log('Sending email notification to:', mailOptions.to)
    const info = await transporter.sendMail(mailOptions)
    console.log('Email sent:', info.messageId)

    res.status(201).json({
      message: 'Message submitted successfully',
      emailSent: true,
    })
  } catch (err) {
    console.error('Contact submission error:', err)
    res.status(500).json({
      error: 'Failed to send message. Please check server logs and Gmail App Password setup.',
    })
  }
}
