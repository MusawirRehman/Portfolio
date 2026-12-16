import React, { useState } from 'react';
import {
  Mail,
  Send,
  CheckCircle2,
  MapPin,
  AlertCircle,
  ExternalLink
} from './LucideIcons';
import { Github, Linkedin } from './Icons';
import confetti from 'canvas-confetti';
import { submitContact } from '../services/api';
import { Reveal } from './Reveal';

export const Contact = ({ profile }) => {
  const receiverEmail = profile?.email || 'musawirrehman0808@gmail.com';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'Full Stack MERN Development',
    subject: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '', fallbackGmailUrl: '' });

  const services = [
    'Full Stack MERN Development',
    'Agentic AI & Autonomous Agent Pipelines',
    'SQL & MongoDB Database Design',
    'React & Frontend Engineering',
    'Node.js & Express API Development',
    'Full-Time Engineering Opportunity',
  ];

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Build pre-filled mailto and Gmail compose URLs from whatever the user has typed
  const buildComposeUrls = (data = formData) => {
    const subjectText = data.subject?.trim()
      ? `[Portfolio Inquiry] ${data.subject.trim()}`
      : `Portfolio Inquiry${data.name?.trim() ? ` from ${data.name.trim()}` : ''}`;

    const bodyLines = [];
    if (data.name?.trim()) bodyLines.push(`Name: ${data.name.trim()}`);
    if (data.email?.trim()) bodyLines.push(`Reply Email: ${data.email.trim()}`);
    if (data.service) bodyLines.push(`Interest: ${data.service}`);
    if (data.message?.trim()) {
      if (bodyLines.length > 0) bodyLines.push('');
      bodyLines.push(data.message.trim());
    }

    const bodyText = bodyLines.join('\n');
    const encodedSubject = encodeURIComponent(subjectText);
    const encodedBody = encodeURIComponent(bodyText);

    return {
      mailtoUrl: `mailto:${receiverEmail}?subject=${encodedSubject}&body=${encodedBody}`,
      gmailUrl: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(receiverEmail)}&su=${encodedSubject}&body=${encodedBody}`,
    };
  };

  const { mailtoUrl, gmailUrl } = buildComposeUrls(formData);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '', fallbackGmailUrl: '' });

    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setStatus({ type: 'error', message: 'Please fill in all required fields.', fallbackGmailUrl: '' });
      return;
    }

    const submittedSnapshot = { ...formData };
    const compose = buildComposeUrls(submittedSnapshot);
    setLoading(true);

    try {
      const res = await submitContact(formData);
      if (res && res.success) {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#38bdf8', '#818cf8', '#a855f7', '#34d399'],
        });

        setStatus({
          type: 'success',
          message: res.emailSent
            ? `Thank you! Your message has been emailed directly to ${receiverEmail}. I will get back to you shortly.`
            : res.message || 'Thank you! Your message has been sent successfully. I will get back to you shortly.',
          fallbackGmailUrl: res.emailSent ? '' : compose.gmailUrl,
        });

        setFormData({
          name: '',
          email: '',
          service: 'Full Stack MERN Development',
          subject: '',
          message: '',
        });
      } else {
        throw new Error(res?.message || 'Submission failed');
      }
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.response?.data?.message || err.message || 'Could not reach server. You can still send your message directly via Gmail below.',
        fallbackGmailUrl: compose.gmailUrl,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-10 sm:py-12 relative bg-[#060913]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8 space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-cyan-400 bg-cyan-950/60 border border-cyan-500/30">
              <Mail className="w-3.5 h-3.5" />
              <span>Let's Build Together</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400">Touch</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Whether you want to discuss full-stack web applications, MongoDB & relational SQL architectures, or Agentic AI workflows—my inbox is open.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">

          {/* Left Info Panel */}
          <Reveal delay={80} className="lg:col-span-5">
            <div className="glass-card h-full p-6 sm:p-7 rounded-3xl border border-white/10 space-y-5">
              <h3 className="text-xl font-bold text-white">Contact Information</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                I am actively considering full-time engineering roles, high-impact freelance builds, and collaborative software projects.
              </p>

              <div className="space-y-4 pt-1">
                <div className="flex items-start gap-3.5">
                  <div className="p-3 rounded-xl bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5">
                    <div className="text-xs text-slate-400 font-medium">Direct Email</div>
                    <a
                      href={mailtoUrl}
                      className="text-sm font-semibold text-white hover:text-cyan-400 transition-colors block break-all"
                      title="Click to email Musawir Rehman directly"
                    >
                      {receiverEmail}
                    </a>
                    <a
                      href={gmailUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-lg bg-cyan-950/60 hover:bg-cyan-900/70 text-cyan-300 border border-cyan-500/30 transition-colors"
                    >
                      <span>Compose in Gmail</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-3 rounded-xl bg-purple-950/60 border border-purple-500/30 text-purple-400 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-medium">Location</div>
                    <div className="text-sm font-semibold text-white">
                      {profile?.location || 'Pakistan / Remote Worldwide'}
                    </div>
                  </div>
                </div>

              </div>

              {/* Socials */}
              <div className="pt-4 border-t border-white/10">
                <div className="text-xs text-slate-400 mb-3 font-medium">Connect on Socials</div>
                <div className="flex items-center gap-3">
                  <a
                    href={profile?.github || 'https://github.com/MusawirRehman'}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-xl glass-panel border border-white/10 text-slate-300 hover:text-white hover:border-cyan-400/50 transition-all hover:scale-105"
                    title="GitHub: https://github.com/MusawirRehman"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href={
                      profile?.linkedin && profile.linkedin !== 'https://linkedin.com'
                        ? profile.linkedin
                        : 'https://www.linkedin.com/in/musawir-rehman/'
                    }
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-xl glass-panel border border-white/10 text-slate-300 hover:text-white hover:border-blue-400/50 transition-all hover:scale-105"
                    title="LinkedIn"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Contact Form */}
          <Reveal delay={160} className="lg:col-span-7">
            <div className="glass-card p-6 sm:p-7 rounded-3xl border border-white/10">
              <form onSubmit={handleSubmit} className="space-y-4">

                {/* Status Alert Banner */}
                {status.message && (
                  <div
                    className={`p-4 rounded-2xl text-xs sm:text-sm flex flex-col gap-2 border ${
                      status.type === 'success'
                        ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300'
                        : 'bg-red-950/40 border-red-500/40 text-red-300'
                    }`}
                    role={status.type === 'success' ? 'status' : 'alert'}
                    aria-live={status.type === 'success' ? 'polite' : 'assertive'}
                  >
                    <div className="flex items-start gap-3">
                      {status.type === 'success' ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                      )}
                      <div>{status.message}</div>
                    </div>

                    {status.fallbackGmailUrl && (
                      <div className="pl-8">
                        <a
                          href={status.fallbackGmailUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-200 border border-cyan-400/40 text-xs font-semibold transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <span>Also Send Directly in Gmail</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="text-xs font-semibold text-slate-300">
                      Your Name <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      required
                      minLength={2}
                      maxLength={100}
                      placeholder="e.g. John Doe"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="text-xs font-semibold text-slate-300">
                      Your Email <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      required
                      maxLength={254}
                      placeholder="e.g. john@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-service" className="text-xs font-semibold text-slate-300">Area of Interest</label>
                    <select
                      id="contact-service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-white/10 text-sm text-white focus:outline-none focus:border-cyan-400 transition-colors"
                    >
                      {services.map((serv) => (
                        <option key={serv} value={serv} className="bg-slate-900 text-white">
                          {serv}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-subject" className="text-xs font-semibold text-slate-300">
                      Subject <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      type="text"
                      id="contact-subject"
                      name="subject"
                      required
                      maxLength={200}
                      placeholder="e.g. Discussing Full Stack Project"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="text-xs font-semibold text-slate-300">
                    Your Message <span className="text-cyan-400">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="4"
                    required
                    minLength={10}
                    maxLength={5000}
                    placeholder="Type your message here — submit via form or send directly in Gmail..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                  ></textarea>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 py-3.5 px-5 rounded-xl font-bold text-sm bg-gradient-to-r from-cyan-500 via-sky-400 to-indigo-500 hover:from-cyan-400 hover:to-indigo-400 text-slate-950 shadow-lg shadow-cyan-500/25 transition-all hover:shadow-cyan-500/40 hover:-translate-y-0.5 disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <span>Sending Message...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>

                  <a
                    href={gmailUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="py-3.5 px-4 rounded-xl font-semibold text-xs sm:text-sm glass-panel border border-cyan-500/30 hover:border-cyan-400 text-cyan-300 hover:text-white transition-all flex items-center justify-center gap-2 shrink-0"
                    title="Open your typed message directly in Gmail"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send via Gmail</span>
                  </a>
                </div>

                <div className="text-[11px] text-slate-400 text-center">
                  Delivered to <span className="text-cyan-400 font-mono">{receiverEmail}</span> &bull; I typically respond within 24 hours.
                </div>
              </form>
            </div>
          </Reveal>

        </div>

      </div>
    </section>
  );
};
