import React from 'react';
import { Users, Target, ShieldCheck } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="pt-24 pb-20 animate-fade-in bg-white min-h-screen">
      
      {/* Hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-brand-dark mb-6">About GroundJob</h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            We are a team of professionals bridging the gap between the diaspora and home. 
            We saw the frustration of lost money, stalled projects, and lack of transparency — and we built the solution.
          </p>
        </div>
      </div>

      {/* Mission/Values */}
      <div className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid md:grid-cols-3 gap-10">
             <div className="text-center">
               <div className="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center shadow-md mb-6 text-brand-gold">
                 <Target size={32} />
               </div>
               <h3 className="text-xl font-bold text-brand-dark mb-3">Our Mission</h3>
               <p className="text-slate-600">To enable Ugandans abroad to invest and manage affairs at home with 100% confidence and zero stress.</p>
             </div>
             <div className="text-center">
               <div className="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center shadow-md mb-6 text-brand-gold">
                 <ShieldCheck size={32} />
               </div>
               <h3 className="text-xl font-bold text-brand-dark mb-3">Our Promise</h3>
               <p className="text-slate-600">We verify everything. If a supplier says a bag of cement costs 35k, we ensure it's actually 35k.</p>
             </div>
             <div className="text-center">
               <div className="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center shadow-md mb-6 text-brand-gold">
                 <Users size={32} />
               </div>
               <h3 className="text-xl font-bold text-brand-dark mb-3">Our Team</h3>
               <p className="text-slate-600">A mix of diaspora returnees and local experts who understand both international standards and local realities.</p>
             </div>
           </div>
        </div>
      </div>

      {/* Image Block */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="relative rounded-2xl overflow-hidden shadow-2xl">
          <img src="https://picsum.photos/1200/500?random=3" alt="GroundJob Team in Kampala" className="w-full h-[400px] object-cover" />
          <div className="absolute inset-0 bg-brand-dark/50 flex items-center justify-center">
             <h2 className="text-3xl md:text-5xl font-bold text-white text-center px-4">"Your Boots on the Ground"</h2>
          </div>
        </div>
      </div>

    </div>
  );
};