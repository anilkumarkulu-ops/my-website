import { useState } from 'react'

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form data:', form)
    alert('Thank you, ' + form.name + '! Tumara message pathaigala.')
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section>
      <h1>Contact Us</h1>
      <p>We are always happy to assist you with your queries and requirements. Get in touch with us today to learn more about our services or to discuss how we can help you.</p>
      <form className="form" onSubmit={handleSubmit}>
        <input name="name" placeholder="Your Name" value={form.name} onChange={handleChange} required />
        <input name="email" type="email" placeholder="Your Email" value={form.email} onChange={handleChange} required />
        <textarea name="message" rows="5" placeholder="Your Message" value={form.message} onChange={handleChange} required />
        <button type="submit">Send</button>
      </form>
    </section>
  )
}

export default Contact