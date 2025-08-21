import React, { useState, useRef } from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

interface ToastProps {
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, type, onClose }) => {
  React.useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`toast ${type} show`} role="alert" aria-live="polite">
      <div className="toast-title">
        {type === 'success' ? 'Success' : 'Error'}
      </div>
      <div className="toast-description">
        {message}
      </div>
    </div>
  );
};

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface FormErrors {
  [key: string]: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: 'general',
    message: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toasts, setToasts] = useState<Array<{ id: number; message: string; type: 'success' | 'error' }>>([]);
  const toastIdRef = useRef(0);

  const showToast = (message: string, type: 'success' | 'error') => {
    const id = ++toastIdRef.current;
    setToasts(prev => [...prev, { id, message, type }]);
  };

  const removeToast = (id: number) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string): boolean => {
    if (!phone) return true; // Phone is optional
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Required fields
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First Name is required';
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last Name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    // Phone validation (if provided)
    if (formData.phone && !validatePhone(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const simulateFormSubmission = (): Promise<void> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simulate success (90% success rate)
        if (Math.random() > 0.1) {
          console.log('Form submitted with data:', formData);
          resolve();
        } else {
          reject(new Error('Network error'));
        }
      }, 1500);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isSubmitting) return;

    if (!validateForm()) {
      showToast('Please correct the errors and try again', 'error');
      return;
    }

    setIsSubmitting(true);

    try {
      await simulateFormSubmission();
      showToast("Thank you! We'll be in touch soon.", 'success');
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        subject: 'general',
        message: ''
      });
    } catch (error) {
      showToast('Something went wrong. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFieldBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    if (!value.trim() && (name === 'firstName' || name === 'lastName' || name === 'email' || name === 'message')) {
      setErrors(prev => ({ ...prev, [name]: `${name === 'firstName' ? 'First Name' : name === 'lastName' ? 'Last Name' : name === 'email' ? 'Email' : 'Message'} is required` }));
    } else if (name === 'email' && value && !validateEmail(value)) {
      setErrors(prev => ({ ...prev, [name]: 'Please enter a valid email address' }));
    } else if (name === 'phone' && value && !validatePhone(value)) {
      setErrors(prev => ({ ...prev, [name]: 'Please enter a valid phone number' }));
    } else {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Toast Container */}
      <div className="toast-container">
        {toasts.map(toast => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </div>

      <main className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            {/* Page Header */}
            <div className="text-center mb-16">
              <h1 className="font-serif text-4xl lg:text-5xl xl:text-6xl font-bold text-text-primary mb-6">
                Contact Us
              </h1>
              <p className="text-xl text-text-secondary">
                Any question or remarks? Just write us a message!
              </p>
            </div>

            {/* Contact Card */}
            <div className="contact-card">
              <div className="contact-grid">
                {/* Contact Information Side */}
                <div className="contact-info">
                  <div className="contact-decoration">
                    <div className="decoration-circle decoration-1"></div>
                    <div className="decoration-circle decoration-2"></div>
                  </div>
                  <div className="contact-content">
                    <h2 className="contact-title">Contact Information</h2>
                    <p className="contact-subtitle">Say something to start a live chat!</p>
                    
                    <div className="contact-details">
                      <div className="contact-item">
                        <Phone className="contact-icon" />
                        <span>+1012 3456 789</span>
                      </div>
                      <div className="contact-item">
                        <Mail className="contact-icon" />
                        <span>demo@gmail.com</span>
                      </div>
                      <div className="contact-item">
                        <MapPin className="contact-icon map-icon" />
                        <div>
                          <div>132 Dartmouth Street Boston,</div>
                          <div>Massachusetts 02156 United States</div>
                        </div>
                      </div>
                    </div>

                    <div className="social-links">
                      <div className="social-link">
                        <div className="social-icon yellow"></div>
                      </div>
                      <div className="social-link">
                        <div className="social-icon pink"></div>
                      </div>
                      <div className="social-link">
                        <div className="social-icon orange"></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contact Form Side */}
                <div className="contact-form-container">
                  <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label">First Name</label>
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          onBlur={handleFieldBlur}
                          className={`form-input ${errors.firstName ? 'error' : ''}`}
                          required
                        />
                        {errors.firstName && <div className="error-message">{errors.firstName}</div>}
                      </div>
                      <div className="form-group">
                        <label className="form-label">Last Name</label>
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          onBlur={handleFieldBlur}
                          className={`form-input ${errors.lastName ? 'error' : ''}`}
                          required
                        />
                        {errors.lastName && <div className="error-message">{errors.lastName}</div>}
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label">Email</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          onBlur={handleFieldBlur}
                          className={`form-input ${errors.email ? 'error' : ''}`}
                          required
                        />
                        {errors.email && <div className="error-message">{errors.email}</div>}
                      </div>
                      <div className="form-group">
                        <label className="form-label">Phone Number</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          onBlur={handleFieldBlur}
                          className={`form-input ${errors.phone ? 'error' : ''}`}
                          placeholder="+1 012 3456 789"
                        />
                        {errors.phone && <div className="error-message">{errors.phone}</div>}
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label subject-label">Select Subject?</label>
                      <div className="radio-grid">
                        <label className="radio-label">
                          <input
                            type="radio"
                            name="subject"
                            value="general"
                            checked={formData.subject === 'general'}
                            onChange={handleInputChange}
                            className="radio-input"
                          />
                          <span className="radio-text">General Inquiry</span>
                        </label>
                        <label className="radio-label">
                          <input
                            type="radio"
                            name="subject"
                            value="support"
                            checked={formData.subject === 'support'}
                            onChange={handleInputChange}
                            className="radio-input"
                          />
                          <span className="radio-text">Support</span>
                        </label>
                        <label className="radio-label">
                          <input
                            type="radio"
                            name="subject"
                            value="sales"
                            checked={formData.subject === 'sales'}
                            onChange={handleInputChange}
                            className="radio-input"
                          />
                          <span className="radio-text">Sales</span>
                        </label>
                        <label className="radio-label">
                          <input
                            type="radio"
                            name="subject"
                            value="partnership"
                            checked={formData.subject === 'partnership'}
                            onChange={handleInputChange}
                            className="radio-input"
                          />
                          <span className="radio-text">Partnership</span>
                        </label>
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Message</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        onBlur={handleFieldBlur}
                        className={`form-textarea ${errors.message ? 'error' : ''}`}
                        placeholder="Write your message.."
                        rows={4}
                        required
                      />
                      {errors.message && <div className="error-message">{errors.message}</div>}
                    </div>

                    <div className="form-submit">
                      <button type="submit" className="btn btn-submit" disabled={isSubmitting}>
                        {isSubmitting ? (
                          <>
                            <div className="spinner"></div>
                            Sending...
                          </>
                        ) : (
                          <span className="btn-text">Send Message</span>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
