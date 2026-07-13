import { useState } from 'react'
import { ArrowRight, ArrowUp } from 'lucide-react'
import { profile } from '../data/profile'

const initialForm = { name: '', email: '', projectType: '', message: '' }

export default function ContactFooter() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle')

  const update = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value })
    if (status !== 'idle') setStatus('idle')
  }

  const submit = (event) => {
    event.preventDefault()
    if (!form.name.trim() || !/^\S+@\S+\.\S+$/.test(form.email) || !form.message.trim()) {
      setStatus('error')
      return
    }
    setStatus('success')
    setForm(initialForm)
  }

  return (
    <footer className="contact" id="contact">
      <div className="container contact__inner">
        <div className="contact__kicker" data-reveal>
          <span>05 — CONTACT</span>
          <span>{profile.availability}</span>
        </div>
        <div className="contact__headline" data-reveal>
          <h2>LET’S BUILD<br />BETTER EXPERIENCES</h2>
          <ArrowRight aria-hidden="true" strokeWidth={0.8} />
        </div>

        <div className="contact__content">
          <div className="contact__details" data-reveal>
            <div>
              <span>EMAIL</span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </div>
            <div>
              <span>WECHAT / PHONE</span>
              <p>{profile.wechat}</p>
              <p>{profile.phone}</p>
            </div>
            <div>
              <span>LOCATION</span>
              <p>{profile.location}</p>
            </div>
            <div className="contact__socials">
              <span>SOCIAL</span>
              {profile.socials.map((social) => (
                <a href={social.href} target="_blank" rel="noreferrer" key={social.label}>{social.label}</a>
              ))}
            </div>
          </div>

          <form className="contact-form" onSubmit={submit} noValidate data-reveal>
            <div className="contact-form__row">
              <label>
                <span>NAME *</span>
                <input name="name" value={form.name} onChange={update} placeholder="Your name" autoComplete="name" />
              </label>
              <label>
                <span>EMAIL *</span>
                <input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" autoComplete="email" />
              </label>
            </div>
            <label>
              <span>PROJECT TYPE</span>
              <select name="projectType" value={form.projectType} onChange={update}>
                <option value="">Select a field</option>
                <option>Product Experience</option>
                <option>Brand & Campaign</option>
                <option>AI Creative</option>
                <option>Motion Design</option>
              </select>
            </label>
            <label>
              <span>MESSAGE *</span>
              <textarea name="message" value={form.message} onChange={update} placeholder="Tell me about the project" rows="4" />
            </label>
            <div className="contact-form__submit">
              <button type="submit">SEND INQUIRY <ArrowRight size={18} strokeWidth={1.5} /></button>
              <p className={`form-status form-status--${status}`} aria-live="polite">
                {status === 'success' && '收到，谢谢。这个演示表单已完成前端校验。'}
                {status === 'error' && '请填写姓名、有效邮箱和项目说明。'}
              </p>
            </div>
          </form>
        </div>

        <div className="contact__footer">
          <span>© 2026 YI NIAO — ALL RIGHTS RESERVED</span>
          <a href="#top">BACK TO TOP <ArrowUp size={15} strokeWidth={1.5} /></a>
        </div>
      </div>
    </footer>
  )
}
