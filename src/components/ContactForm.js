export default function ContactForm({
  formData,
  onChange,
  onSubmit,
  status,
  errorMessage
}) {
  const handleInputChange = (field, value) => {
    onChange({ ...formData, [field]: value });
  };

  return (
    <form onSubmit={onSubmit}>
      <div className="mb-6">
        <label 
          htmlFor="name" 
          className="block text-gray-700 font-medium mb-2"
        >
          Your Name
        </label>
        <input
          type="text"
          id="name"
          value={formData.name}
          onChange={(e) => handleInputChange('name', e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white"
          placeholder="John Doe"
          required
        />
      </div>

      <div className="mb-6">
        <label 
          htmlFor="email" 
          className="block text-gray-700 font-medium mb-2"
        >
          Email Address
        </label>
        <input
          type="email"
          id="email"
          value={formData.email}
          onChange={(e) => handleInputChange('email', e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white"
          placeholder="john@example.com"
          required
        />
      </div>

      <div className="mb-6">
        <label 
          htmlFor="message" 
          className="block text-gray-700 font-medium mb-2"
        >
          Your Message
        </label>
        <textarea
          id="message"
          value={formData.message}
          onChange={(e) => handleInputChange('message', e.target.value)}
          rows="6"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-vertical bg-white"
          placeholder="Tell us how we can help..."
          required
        />
      </div>

      <button 
        type="submit" 
        disabled={status === 'loading'}
        className="w-full bg-gray-900 text-white font-medium py-3 px-6 rounded-lg hover:bg-gray-800 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
      >
        {status === 'loading' ? 'Sending...' : 'Send Message'}
      </button>

      {status === 'success' && (
        <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-green-700 font-medium">
            ✓ Message sent successfully! We'll get back to you soon.
          </p>
        </div>
      )}
      
      {status === 'error' && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-700 font-medium">
            ✗ {errorMessage}
          </p>
        </div>
      )}
    </form>
  );
}
