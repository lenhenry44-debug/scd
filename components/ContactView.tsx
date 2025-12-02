import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

const ContactView: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // In a real app, this would send data to a backend
  };

  if (submitted) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-6 text-center">
        <div className="bg-green-100 p-4 rounded-full mb-4">
          <CheckCircle className="text-green-600" size={48} />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Message Sent!</h2>
        <p className="text-gray-600 mb-6">Thank you for your feedback. We will get back to you shortly.</p>
        <button 
          onClick={() => setSubmitted(false)}
          className="bg-church-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-church-700"
        >
          Send Another
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6 pb-24">
      <h1 className="text-3xl font-serif font-bold text-church-900 mb-6">Contact Us</h1>
      
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-church-100">
            <h3 className="font-bold text-lg text-gray-800 mb-4">Simla-Chandigarh Diocese</h3>
            <div className="space-y-4 text-gray-600">
              <div className="flex items-start space-x-3">
                <MapPin className="text-church-500 mt-1 flex-shrink-0" size={18} />
                <p>Bishop's House, Sector 19-A,<br/>Chandigarh - 160019, India</p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="text-church-500 flex-shrink-0" size={18} />
                <p>+91 172 277 3777</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="text-church-500 flex-shrink-0" size={18} />
                <p>contact@simlachandigarh.org</p>
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-lg border-t-4 border-church-500">
          <h3 className="font-bold text-xl text-gray-800 mb-4">Send Feedback</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input required type="text" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-church-500 focus:border-church-500 outline-none transition" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input required type="email" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-church-500 focus:border-church-500 outline-none transition" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
              <textarea required rows={4} className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-church-500 focus:border-church-500 outline-none transition"></textarea>
            </div>
            <button type="submit" className="w-full flex items-center justify-center space-x-2 bg-church-600 text-white py-3 rounded-lg font-medium hover:bg-church-700 transition transform active:scale-95 shadow-md">
              <Send size={18} />
              <span>Send Message</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactView;