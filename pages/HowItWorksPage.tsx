import React from 'react';
import { ClipboardList, Search, UserCheck, Play, Camera, FileCheck, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';

const steps = [
  {
    icon: ClipboardList,
    title: "Submit Request",
    desc: "Fill out our simple form detailing what you need done. Be as specific as possible regarding budget and timeline."
  },
  {
    icon: Search,
    title: "Sourcing & Assessment",
    desc: "We analyze your request and source the best suppliers or professionals for the job or work with your own supplier. We verify their availability."
  },
  {
    icon: UserCheck,
    title: "Vetting & Proposal",
    desc: "We conduct background checks and negotiate pricing. You receive a transparent quote with our service fee included."
  },
  {
    icon: Play,
    title: "Execution Begins",
    desc: "Once you approve and fund the project (often in milestones), work begins immediately under our supervision."
  },
  {
    icon: Camera,
    title: "Monitoring & Updates",
    desc: "We visit the site/supplier. You receive photos, videos, and status reports via WhatsApp or email."
  },
  {
    icon: FileCheck,
    title: "Verification",
    desc: "We verify the quality of work or goods against your requirements before final payments are released."
  },
  {
    icon: CheckCircle2,
    title: "Completion",
    desc: "Job is completed. You receive a final report and full expense breakdown. Peace of mind achieved."
  }
];

export const HowItWorksPage: React.FC = () => {
  return (
    <div className="pt-24 pb-20 animate-fade-in bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-brand-dark mb-4">How It Works</h1>
          <p className="text-xl text-slate-600">A transparent, step-by-step process designed for trust.</p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-4 bottom-4 w-0.5 bg-slate-200 transform md:-translate-x-1/2"></div>

          <div className="space-y-12">
            {steps.map((step, index) => (
              <div key={index} className={`relative flex flex-col md:flex-row gap-8 md:gap-0 items-start md:items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>

                {/* Content */}
                <div className="ml-20 md:ml-0 md:w-1/2 md:px-12">
                  <div className={`bg-slate-50 p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow ${index % 2 === 0 ? 'text-left' : 'md:text-right text-left'}`}>
                    <h3 className="text-lg font-bold text-brand-dark mb-2">{step.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>

                {/* Icon/Marker */}
                <div className="absolute left-0 md:left-1/2 w-16 h-16 rounded-full bg-white border-4 border-slate-100 flex items-center justify-center z-10 transform md:-translate-x-1/2">
                  <div className="w-10 h-10 rounded-full bg-brand-dark text-white flex items-center justify-center">
                    <step.icon size={18} />
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 text-center">
          <a href="/app/">
            <Button size="lg" className="px-12">Get Started</Button>
          </a>
        </div>

      </div>
    </div>
  );
};