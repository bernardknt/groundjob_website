import React, { useState } from 'react';
import { Button } from '../components/ui/Button';

export const RequestJobPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    country: '',
    serviceType: 'Construction',
    description: '',
    budget: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic to handle submission would go here
    alert("Thank you for your request. We will contact you shortly.");
  };

  return (
    <div className="pt-24 pb-20 animate-fade-in bg-slate-50 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-brand-dark py-10 px-8 text-center">
            <h1 className="text-3xl font-bold text-white mb-2">Request a Job</h1>
            <p className="text-brand-goldLight opacity-90">Tell us what needs to be done. We'll handle the rest.</p>
          </div>

          <form onSubmit={handleSubmit} className="p-8 md:p-12 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Full Name</label>
                <input 
                  type="text" 
                  name="name"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Email Address</label>
                <input 
                  type="email" 
                  name="email"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">WhatsApp Number</label>
                <input 
                  type="tel" 
                  name="phone"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all"
                  placeholder="+44 7700 900000"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Current Country</label>
                <input 
                  type="text" 
                  name="country"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all"
                  placeholder="UK, USA, Canada..."
                  value={formData.country}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Service Category</label>
              <select 
                name="serviceType"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all bg-white"
                value={formData.serviceType}
                onChange={handleChange}
              >
                <option value="Construction">Construction & Renovation</option>
                <option value="Property">Property Management</option>
                <option value="Family">Parent/Family Support</option>
                <option value="Procurement">Purchasing & Delivery</option>
                <option value="Documents">Document Processing</option>
                <option value="Other">Other / Custom Request</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Job Details</label>
              <textarea 
                name="description"
                required
                rows={5}
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all"
                placeholder="Describe specifically what you need done..."
                value={formData.description}
                onChange={handleChange}
              ></textarea>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Estimated Budget (Optional)</label>
              <input 
                type="text" 
                name="budget"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all"
                placeholder="e.g. 1M UGX, or $500"
                value={formData.budget}
                onChange={handleChange}
              />
            </div>

            <div className="pt-4">
              <Button type="submit" fullWidth size="lg">Submit Request</Button>
              <p className="text-center text-xs text-slate-500 mt-4">
                We respect your privacy. Your information is never shared without permission.
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};