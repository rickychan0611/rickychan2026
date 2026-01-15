import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import emailjs from '@emailjs/browser';

gsap.registerPlugin(ScrollTrigger);

const Contact: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // TODO: Replace these with your actual EmailJS service/template/user IDs
    const SERVICE_ID = 'service_q2addd6';
    const TEMPLATE_ID = 'template_rl70hui';
    const PUBLIC_KEY = 'MOpFOuA4h2wcngfaX';

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        PUBLIC_KEY
      );
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      setModalMessage('Thank you for your message! I\'ll get back to you soon.');
      setIsSuccess(true);
      setShowModal(true);
    } catch (error) {
      setModalMessage('Sorry, there was an error sending your message. Please try again later.');
      setIsSuccess(false);
      setShowModal(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setModalMessage('');
  };


  useEffect(() => {
    if (!sectionRef.current) return;

    // Header animation
    if (headerRef.current) {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
          }
        }
      );
    }

    // Form animation
    if (formRef.current) {
      const formElements = formRef.current.querySelectorAll('h3, .form-group, button');

      gsap.fromTo(
        formElements,
        {
          opacity: 0,
          x: -60
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: formRef.current,
            start: 'top 75%',
            end: 'bottom 25%',
          }
        }
      );
    }

    // Contact info animation
    if (infoRef.current) {
      const infoElements = infoRef.current.querySelectorAll('h3, p, .contact-item, .social-links');

      gsap.fromTo(
        infoElements,
        {
          opacity: 0,
          x: 60
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: infoRef.current,
            start: 'top 75%',
            end: 'bottom 25%',
          }
        }
      );

      // Social links stagger animation
      const socialLinks = infoRef.current.querySelectorAll('.social-link');
      gsap.fromTo(
        socialLinks,
        {
          opacity: 0,
          y: 30,
          scale: 0.8
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: infoRef.current,
            start: 'top 70%',
            end: 'bottom 30%',
          }
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section id="contact" className="section relative" ref={sectionRef}
      style={{
        position: 'relative'
      }}
    >
      <div className="container">
        <div className="section-header" ref={headerRef}>
          <div className="mx-6 mt-20 flex pb-2 font-oxanium text-6xl">
            Contact Me
          </div>
          <p className="mx-6 text-lg  text-gray-500">
            I'm always interested in hearing about new opportunities and exciting projects.
            Let's work together to bring your ideas to life!
          </p>
        </div>

        <div className="px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 mt-16 relative" style={{ zIndex: 25 }}>
          {/* Contact Form */}
          <div className="flex flex-col gap-6" ref={formRef}>
            
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="flex flex-col gap-2 form-group">
                <label htmlFor="name" className="font-semibold text-black">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="z-[30] p-4 border border-gray-300 rounded bg-white text-black transition-colors duration-300 focus:border-black outline-none pointer-events-auto"
                  placeholder="Your name"
                  style={{ pointerEvents: 'auto' }}
                />
              </div>

              <div className="flex flex-col gap-2 form-group">
                <label htmlFor="email" className="font-semibold text-black">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="z-[30] p-4 border border-gray-300 rounded bg-white text-black transition-colors duration-300 focus:border-black outline-none pointer-events-auto"
                  placeholder="your.email@example.com"
                  style={{ pointerEvents: 'auto' }}
                />
              </div>

              <div className="flex flex-col gap-2 form-group">
                <label htmlFor="subject" className="font-semibold text-black">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="z-[30] p-4 border border-gray-300 rounded bg-white text-black transition-colors duration-300 focus:border-black outline-none pointer-events-auto"
                  placeholder="What's this about?"
                  style={{ pointerEvents: 'auto' }}
                />
              </div>

              <div className="flex flex-col gap-2 form-group">
                <label htmlFor="message" className="font-semibold text-black">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className="z-[30] p-4 border border-gray-300 rounded bg-white text-black transition-colors duration-300 focus:border-black outline-none resize-vertical pointer-events-auto"
                  placeholder="Tell me about your project..."
                  style={{ pointerEvents: 'auto' }}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="ml-2 mt-14 rounded-lg bg-[#f05122] pb-2 pt-3 text-center font-oxanium text-lg text-white"
              >
                {isSubmitting ? 'Sending...' : 'Send'}
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="flex flex-col gap-8" ref={infoRef}>

            <div className="flex flex-col gap-6 contact-items">
              {/* {contactInfo.map((info, index) => (
                <div key={index} className="flex items-center gap-4 contact-item">
                  <div className="w-10 h-10 bg-black text-white flex items-center justify-center rounded font-semibold">
                    {info.title.charAt(0)}
                  </div>
                  <div>
                    <h5 className="text-lg font-semibold mb-1 text-black">{info.title}</h5>
                    <a href={info.link} className="text-gray-600 no-underline hover:text-black transition-colors duration-300">{info.value}</a>
                  </div>
                </div>
              ))} */}
            </div>

            {/* Social Links */}
            <div>
              {/* <h4 className="text-black mb-4">Socials</h4> */}
              <div className="flex gap-4 social-links">
                {/* {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link w-12 h-12 bg-gray-200 text-gray-800 flex items-center justify-center rounded no-underline transition-all duration-300 hover:bg-black hover:text-white hover:-translate-y-0.5 text-sm font-medium"
                  >
                    {social.name}
                  </a>
                ))} */}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success/Error Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md mx-4 relative">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-2xl"
            >
              ×
            </button>
            <div className="text-center">
              <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${isSuccess ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                }`}>
                {isSuccess ? (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
              </div>
              <h3 className={`text-xl font-semibold mb-2 ${isSuccess ? 'text-green-800' : 'text-red-800'
                }`}>
                {isSuccess ? 'Message Sent!' : 'Error'}
              </h3>
              <p className="text-gray-700 mb-6">{modalMessage}</p>
              <button
                onClick={closeModal}
                className="px-6 py-2 rounded-lg font-medium transition-colors bg-black text-white hover:bg-gray-900"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Contact; 