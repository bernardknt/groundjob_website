import React from 'react';
import { Home, Hammer, ShoppingBag, Truck, FileText, Heart, ShieldCheck, Briefcase } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';

const services = [
  {
    icon: Home,
    title: "Property Management",
    desc: "Regular inspections, tenant management, rent collection, and maintenance supervision for your properties."
  },
  {
    icon: Hammer,
    title: "Construction Oversight",
    desc: "We visit your site, verify materials, track progress against timelines, and send detailed video reports."
  },
  {
    icon: Heart,
    title: "Parent & Family Support",
    desc: "Grocery deliveries, medical appointment coordination, and welfare checks for aging parents."
  },
  {
    icon: ShoppingBag,
    title: "Purchasing & Procurement",
    desc: "Need something bought and delivered? We source authentic goods, negotiate prices, and deliver safely."
  },
  {
    icon: FileText,
    title: "Document Retrieval",
    desc: "Processing land titles, birth certificates, academic transcripts, or government documents."
  },
  {
    icon: Truck,
    title: "Logistics & Errands",
    desc: "Custom errands, airport pickups for visitors, or moving items securely across town."
  },
  {
    icon: Briefcase,
    title: "Business Representation",
    desc: "Need someone to attend a meeting or inspect a business premise on your behalf? We go so you don't have to."
  },
  {
    icon: ShieldCheck,
    title: "Supplier Vetting",
    desc: "Background checks on contractors, verifying business licenses, and checking past work quality."
  }
];

export const ServicesPage: React.FC = () => {
  return (
    <div className="pt-24 pb-20 animate-fade-in bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6">What We Can Do For You</h1>
          <p className="text-xl text-slate-600">
            From complex construction projects to simple family errands, we are your eyes and ears on the ground.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="w-14 h-14 bg-blue-50 text-blue-700 rounded-xl flex items-center justify-center mb-6">
                <service.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed">{service.desc}</p>
            </div>
          ))}

          {/* Custom Request Card */}
          <div className="bg-brand-dark text-white p-8 rounded-xl shadow-xl flex flex-col justify-center items-center text-center">
            <h3 className="text-xl font-bold mb-3">Have a specific need?</h3>
            <p className="text-slate-300 mb-8">We handle custom requests tailored to your unique situation.</p>
            <a href="/app/">
              <Button variant="secondary" fullWidth>Get Started</Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};