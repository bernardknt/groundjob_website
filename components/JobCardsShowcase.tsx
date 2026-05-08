import React from 'react';
import { Heart, Headphones, Home, Wrench, Building2, ShoppingBag, Plane, Gift, Users, Briefcase, MapPin, Camera } from 'lucide-react';

interface JobCard {
    title: string;
    icon: React.ElementType;
    color: string;
    bgGradient: string;
    rotation: string;
    position: string;
    floatDelay: string;
}

const jobCards: JobCard[] = [
    {
        title: "Get my Wife flowers for Valentine's",
        icon: Heart,
        color: 'text-pink-600',
        bgGradient: 'from-pink-100 to-rose-100',
        rotation: 'rotate-3',
        position: 'top-0 left-0',
        floatDelay: '0s'
    },
    {
        title: "Check Customer Care of Business",
        icon: Headphones,
        color: 'text-blue-600',
        bgGradient: 'from-blue-100 to-cyan-100',
        rotation: '-rotate-2',
        position: 'top-0 right-0',
        floatDelay: '0.5s'
    },
    {
        title: "Help Parents Move from Home",
        icon: Home,
        color: 'text-green-600',
        bgGradient: 'from-green-100 to-emerald-100',
        rotation: 'rotate-1',
        position: 'top-16 left-1/4',
        floatDelay: '1s'
    },
    {
        title: "Take my car to the Garage",
        icon: Wrench,
        color: 'text-orange-600',
        bgGradient: 'from-orange-100 to-amber-100',
        rotation: '-rotate-3',
        position: 'top-32 right-1/4',
        floatDelay: '1.5s'
    },
    {
        title: "Check on my Construction Site",
        icon: Building2,
        color: 'text-purple-600',
        bgGradient: 'from-purple-100 to-violet-100',
        rotation: 'rotate-2',
        position: 'bottom-32 left-1/3',
        floatDelay: '2s'
    },
    {
        title: "Shop for Groceries for Mom",
        icon: ShoppingBag,
        color: 'text-teal-600',
        bgGradient: 'from-teal-100 to-cyan-100',
        rotation: '-rotate-1',
        position: 'bottom-16 right-1/3',
        floatDelay: '2.5s'
    },
    {
        title: "Pick Up Visitor from Airport",
        icon: Plane,
        color: 'text-indigo-600',
        bgGradient: 'from-indigo-100 to-blue-100',
        rotation: 'rotate-3',
        position: 'bottom-0 left-10',
        floatDelay: '3s'
    },
    {
        title: "Deliver Gift to Relative",
        icon: Gift,
        color: 'text-red-600',
        bgGradient: 'from-red-100 to-pink-100',
        rotation: '-rotate-2',
        position: 'bottom-0 right-10',
        floatDelay: '3.5s'
    },
    {
        title: "Attend Family Event on My Behalf",
        icon: Users,
        color: 'text-yellow-600',
        bgGradient: 'from-yellow-100 to-amber-100',
        rotation: 'rotate-1',
        position: 'top-24 left-1/2',
        floatDelay: '4s'
    },
    {
        title: "Handle Business Documents",
        icon: Briefcase,
        color: 'text-slate-600',
        bgGradient: 'from-slate-100 to-gray-100',
        rotation: '-rotate-3',
        position: 'bottom-24 right-1/2',
        floatDelay: '4.5s'
    },
    {
        title: "Scout Property for Purchase",
        icon: MapPin,
        color: 'text-emerald-600',
        bgGradient: 'from-emerald-100 to-green-100',
        rotation: 'rotate-2',
        position: 'top-8 right-1/3',
        floatDelay: '5s'
    },
    {
        title: "Take Photos of Completed Work",
        icon: Camera,
        color: 'text-fuchsia-600',
        bgGradient: 'from-fuchsia-100 to-purple-100',
        rotation: '-rotate-1',
        position: 'bottom-8 left-1/3',
        floatDelay: '5.5s'
    }
];

export const JobCardsShowcase: React.FC = () => {
    return (
        <>
            <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-15px);
          }
        }
        
        .floating-card {
          animation: float 4s ease-in-out infinite;
        }
        
        .floating-card:hover {
          animation-play-state: paused;
        }
      `}</style>

            <section className="py-20 bg-gradient-to-b from-white to-slate-50 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl lg:text-4xl font-bold text-brand-dark mb-4">
                            We Handle Any Job Back Home
                        </h2>
                        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                            From everyday errands to major projects — if it needs doing on the ground, we've got you covered.
                        </p>
                    </div>

                    {/* Desktop view - scattered floating cards */}
                    <div className="hidden lg:block relative h-[450px]">
                        {jobCards.map((job, index) => (
                            <div
                                key={index}
                                className={`absolute ${job.position} transform ${job.rotation} hover:scale-125 hover:rotate-0 hover:z-50 transition-all duration-500 animate-fade-in floating-card cursor-grab active:cursor-grabbing`}
                                style={{
                                    animationDelay: job.floatDelay
                                }}
                            >
                                <div className={`bg-gradient-to-br ${job.bgGradient} p-5 rounded-2xl shadow-lg hover:shadow-2xl border border-white/50 backdrop-blur-sm min-w-[260px] max-w-[300px] group`}>
                                    <div className="flex items-start gap-3">
                                        <div className={`shrink-0 w-11 h-11 rounded-xl bg-white/80 flex items-center justify-center ${job.color} group-hover:scale-125 group-hover:rotate-12 transition-all duration-300`}>
                                            <job.icon size={22} strokeWidth={2.5} />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-slate-800 text-sm leading-snug group-hover:text-slate-900 transition-colors">
                                                {job.title}
                                            </h3>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Mobile/Tablet view - grid layout */}
                    <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {jobCards.map((job, index) => (
                            <div
                                key={index}
                                className="animate-fade-in"
                                style={{ animationDelay: `${index * 50}ms` }}
                            >
                                <div className={`bg-gradient-to-br ${job.bgGradient} p-6 rounded-2xl shadow-lg hover:shadow-xl border border-white/50 transition-all duration-300 hover:scale-105`}>
                                    <div className="flex items-start gap-4">
                                        <div className={`shrink-0 w-12 h-12 rounded-xl bg-white/80 flex items-center justify-center ${job.color}`}>
                                            <job.icon size={24} strokeWidth={2.5} />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-slate-800 text-sm leading-snug">
                                                {job.title}
                                            </h3>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* CTA */}
                    <div className="text-center mt-12">
                        <p className="text-slate-600 text-lg mb-4">
                            Don't see your task? <span className="font-semibold text-brand-gold">We handle it all.</span>
                        </p>
                    </div>
                </div>
            </section>
        </>
    );
};
