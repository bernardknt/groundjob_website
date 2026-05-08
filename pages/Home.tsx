import React from 'react';
import { Button } from '../components/ui/Button';
import { TypingEffect } from '../components/TypingEffect';
import { JobCardsShowcase } from '../components/JobCardsShowcase';
import { HeroCarousel } from '../components/HeroCarousel';
import { ArrowRight, CheckCircle, Eye, Shield, MessageSquare, AlertTriangle, TrendingUp, Clock, FileCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Home: React.FC = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-slate-50">
        <div className="absolute inset-0 bg-white opacity-40 z-0"></div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-amber-50 to-transparent opacity-50 z-0"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-slide-up">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-800 text-xs font-semibold tracking-wide uppercase">
                <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
                Trusted by Ugandans in UK, US, Canada and all Over in the Diaspora
              </div>

              <h1 className="text-4xl lg:text-6xl font-bold text-brand-dark tracking-tight leading-tight">
                We Get Things Done <br className="hidden lg:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-amber-600">Back Home</span> — Properly.
              </h1>

              <p className="text-lg text-slate-600 leading-relaxed max-w-xl border-l-4 border-brand-gold pl-4 italic">
                <TypingEffect
                  phrases={[
                    "Ensuring ekiri ku ground matches ekiri mu budget.",
                    "You know exactly what stage your project is at",
                    "You sleep knowing someone is getting your job done"
                  ]}
                  typingSpeed={50}
                  deletingSpeed={30}
                  pauseDuration={2500}
                />
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a href="/app/">
                  <Button size="lg" className="w-full sm:w-auto shadow-xl shadow-amber-500/20">
                    Get Started
                  </Button>
                </a>
                <Link to="/how-it-works">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    How It Works
                  </Button>
                </Link>
              </div>

              <div className="pt-8 flex items-center gap-6 text-sm text-slate-500 font-medium">
                <div className="flex items-center gap-2">
                  <Shield size={18} className="text-brand-gold" />
                  <span>Vetted Suppliers</span>
                </div>
                <div className="flex items-center gap-2">
                  <Eye size={18} className="text-brand-gold" />
                  <span>Transparent</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-brand-gold" />
                  <span>Verified Results</span>
                </div>
              </div>
            </div>

            <HeroCarousel />
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-brand-dark mb-4">The Truth: Managing Things Back Home is Hard.</h2>
            <p className="text-xl text-slate-600">What you're told ku ground rarely matches what you paid for.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Money gets eaten", icon: AlertTriangle, desc: "Funds disappear into 'emergencies' that don't exist." },
              { title: "Suppliers overcharge", icon: TrendingUp, desc: "Diaspora pricing is real. You pay double for half the quality." },
              { title: "Projects stall", icon: Clock, desc: "Weeks turn into months. Excuses pile up while work stops." }
            ].map((item, i) => (
              <div key={i} className="bg-slate-50 p-8 rounded-xl border border-slate-100 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-6">
                  <item.icon className="text-red-600" size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Cards Showcase */}
      <JobCardsShowcase />

      {/* Value Prop */}
      <section className="py-20 bg-slate-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">We Handle Everything on the Ground For You</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Full project management. Zero headaches.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Make a Request", desc: "You tell us the job, project, or errand." },
              { step: "02", title: "We Source & Vet", desc: "We find the right people and verify pricing." },
              { step: "03", title: "We Monitor", desc: "We supervise work and enforce timelines." },
              { step: "04", title: "Live Updates", desc: "Photos, videos, receipts — full transparency." }
            ].map((card, idx) => (
              <div key={idx} className="relative p-6 rounded-lg bg-slate-800/50 border border-slate-700 hover:bg-slate-800 transition-colors group">
                <div className="text-4xl font-bold text-slate-700 mb-4 group-hover:text-brand-gold transition-colors">{card.step}</div>
                <h3 className="text-xl font-bold mb-3 text-white">{card.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-20 bg-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h2 className="text-3xl font-bold text-brand-dark">Why Diaspora Trust GroundJob</h2>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="shrink-0 mt-1">
                    <div className="w-8 h-8 rounded-full bg-brand-gold flex items-center justify-center text-white">
                      <FileCheck size={18} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">Full Transparency</h3>
                    <p className="text-slate-600 mt-1">Everything documented. Nothing hidden. We provide receipts and reports for every shilling.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="shrink-0 mt-1">
                    <div className="w-8 h-8 rounded-full bg-brand-gold flex items-center justify-center text-white">
                      <MessageSquare size={18} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">Zero Drama</h3>
                    <p className="text-slate-600 mt-1">No stories. No chasing. We handle the awkward conversations so you don't have to.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="shrink-0 mt-1">
                    <div className="w-8 h-8 rounded-full bg-brand-gold flex items-center justify-center text-white">
                      <Shield size={18} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">Peace of Mind</h3>
                    <p className="text-slate-600 mt-1">Stay in control from 7,000 miles away. You make the decisions, we do the legwork.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
              <img src="/images/flowers.png" alt="Happy client on video call" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-8">
                <blockquote className="text-white font-medium text-lg italic mb-4">
                  "The flowers were delivered on time. GroundJob sent me a confirmation photo."
                </blockquote>
                <div className="text-amber-400 font-bold text-sm uppercase tracking-wide">— Sarah K., Dubai, UAE</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold text-brand-dark mb-6">Ready to Get Something Done Back Home?</h2>
          <p className="text-xl text-slate-600 mb-10">Stop relying on hope. Start relying on professionals.</p>
          <a href="/app/">
            <Button size="lg" className="px-12 py-4 text-lg shadow-xl shadow-brand-dark/20 hover:scale-105 transition-transform">
              Get Started Now
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
};