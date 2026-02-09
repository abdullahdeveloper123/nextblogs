import { useState } from 'react';
import Layout from '../components/Layout';
import ContactForm from '../components/ContactForm';

/**
 * Contact Page
 * Manages form state and handles submission to the contact API
 * Requirements: 5.1, 5.2, 5.5
 */
export default function Contact() {
  // Form state management
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  // Status tracking: idle, loading, success, error
  const [status, setStatus] = useState('idle');
  
  // Error message storage
  const [errorMessage, setErrorMessage] = useState('');

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Set loading state
    setStatus('loading');
    setErrorMessage('');

    try {
      // Call the contact API route
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        // Success - clear form and show success message
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        // Error - display error message from API
        setStatus('error');
        setErrorMessage(data.error || 'An error occurred. Please try again.');
      }
    } catch (error) {
      // Network or other error
      setStatus('error');
      setErrorMessage('Failed to send message. Please check your connection and try again.');
    }
  };

  return (
    <Layout>
      <div className="bg-white py-16">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold mb-4 text-gray-900">Get in Touch</h1>
            <p className="text-gray-600 text-lg">
              Have questions about sustainability? We're here to help guide your journey toward a greener future.
            </p>
          </div>
          
          <div className="bg-gray-50 rounded-2xl p-8">
            <ContactForm
              formData={formData}
              onChange={setFormData}
              onSubmit={handleSubmit}
              status={status}
              errorMessage={errorMessage}
            />
          </div>
          
          <div className="mt-12 grid md:grid-cols-3 gap-6 text-center">
            <div className="p-6">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-green-600 text-xl">📧</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Email Us</h3>
              <p className="text-gray-600 text-sm">hello@nextblogs.com</p>
            </div>
            
            <div className="p-6">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-green-600 text-xl">💬</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Live Chat</h3>
              <p className="text-gray-600 text-sm">Available Mon-Fri, 9am-5pm</p>
            </div>
            
            <div className="p-6">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-green-600 text-xl">📍</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Visit Us</h3>
              <p className="text-gray-600 text-sm">123 Green Street, Eco City</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
