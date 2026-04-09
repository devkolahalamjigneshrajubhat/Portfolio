import React, { useState } from 'react';
import { CalendarBlank, WhatsappLogo, PaperPlaneRight, CheckCircle, Warning } from '@phosphor-icons/react';
import { formatINR } from '../utils/currency';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [selectedPackage, setSelectedPackage] = useState('Growth');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState('idle'); // idle, sending, success, error

  const packages = [
    { name: 'Starter', price: formatINR(4999) },
    { name: 'Growth', price: formatINR(9999) },
    { name: 'Pro', price: `${formatINR(19999)}+` }
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');

    // EmailJS Configuration
    const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    const templateParams = {
      name: formData.name,
      email: formData.email,
      plan: selectedPackage,
      message: formData.message,
      to_email: import.meta.env.VITE_CONTACT_EMAIL
    };

    emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY)
      .then((response) => {
        console.log('SUCCESS!', response.status, response.text);
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      }, (err) => {
        console.log('FAILED...', err);
        setStatus('error');
      });
  };

  return (
    <section id="contact" className="py-24 bg-surfaceHighlight border-t border-border relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[150px] pointer-events-none translate-x-1/3 -translate-y-1/3"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-2 gap-16">
        <div>
          <h2 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6">Let's scale your business.</h2>
          <p className="text-xl text-textSecondary mb-12 max-w-md">
            Stop leaving money on the table with an underperforming website. Reach out today.
          </p>

          <div className="space-y-6">
            <a href={`tel:${import.meta.env.VITE_CONTACT_PHONE}`} className="flex items-center gap-4 bg-surface border border-border hover:border-accent p-6 rounded-xl transition-all group">
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                <CalendarBlank size={24} weight="fill" />
              </div>
              <div>
                <h3 className="font-bold text-textPrimary text-lg">Book a free strategy call</h3>
                <p className="text-textSecondary">Call us directly to discuss your goals</p>
              </div>
            </a>

            <a href={import.meta.env.VITE_WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 bg-surface border border-border hover:border-[#25D366] p-6 rounded-xl transition-all group">
              <div className="w-12 h-12 bg-[#25D366]/10 rounded-full flex items-center justify-center text-[#25D366] group-hover:scale-110 transition-transform">
                <WhatsappLogo size={24} weight="fill" />
              </div>
              <div>
                <h3 className="font-bold text-textPrimary text-lg">Chat on WhatsApp</h3>
                <p className="text-textSecondary">Fastest way to get in touch</p>
              </div>
            </a>
          </div>
        </div>

        <div className="bg-surface border border-border p-8 rounded-2xl shadow-2xl relative transition-all duration-500">
          {status === 'success' ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center text-accent mb-6 animate-bounce">
                <CheckCircle size={48} weight="fill" />
              </div>
              <h3 className="text-3xl font-display font-bold mb-4">Request Sent!</h3>
              <p className="text-textSecondary mb-8 max-w-xs">
                Thank you for reaching out. We've received your inquiry and will get back to you within 24 hours.
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="text-accent font-bold hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <>
              <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-textSecondary mb-2">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-surfaceHighlight border border-border rounded-md px-4 py-3 text-textPrimary focus:outline-none focus:border-accent transition-colors"
                      placeholder="John Doe"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-textSecondary mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-surfaceHighlight border border-border rounded-md px-4 py-3 text-textPrimary focus:outline-none focus:border-accent transition-colors"
                      placeholder="john@company.com"
                      required
                    />
                  </div>
                </div>

                {/* INVESTMENT PACKAGES SELECTION */}
                <div>
                  <label className="block text-sm font-medium text-textSecondary mb-3">Investment Interest (Planning)</label>
                  <div className="grid grid-cols-3 gap-2">
                    {packages.map((pkg) => (
                      <button
                        key={pkg.name}
                        type="button"
                        onClick={() => setSelectedPackage(pkg.name)}
                        className={`flex flex-col items-center py-2.5 px-2 rounded-md border transition-all duration-300 ${selectedPackage === pkg.name
                            ? 'bg-accent border-accent text-background shadow-[0_0_15px_rgba(0,240,255,0.3)]'
                            : 'bg-surfaceHighlight border-border text-textSecondary hover:border-accent/50'
                          }`}
                      >
                        <span className="text-[10px] font-bold uppercase tracking-wider mb-0.5">{pkg.name}</span>
                        <span className={`text-[11px] font-display font-extrabold ${selectedPackage === pkg.name ? 'text-background' : 'text-textPrimary'}`}>
                          {pkg.price}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-textSecondary mb-2">How can we help?</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className="w-full bg-surfaceHighlight border border-border rounded-md px-4 py-3 text-textPrimary focus:outline-none focus:border-accent transition-colors"
                    placeholder="Tell us about your project goals..."
                    required
                  ></textarea>
                </div>

                {status === 'error' && (
                  <div className="flex items-center gap-2 p-4 bg-red-500/10 border border-red-500/20 text-red-500 rounded-md text-sm">
                    <Warning size={20} />
                    <span>Something went wrong. Try <a href={import.meta.env.VITE_WHATSAPP_LINK} className="underline font-bold">WhatsApp</a> instead?</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full bg-textPrimary text-background font-bold py-4 rounded-md hover:bg-accent transition-colors flex justify-center items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group"
                >
                  {status === 'sending' ? (
                    'Sending...'
                  ) : (
                    <>
                      Send Request <PaperPlaneRight weight="bold" className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
