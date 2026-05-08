import React, { useState, useEffect } from 'react';

interface LiveUpdateCard {
    image: string;
    location: string;
    message: string;
}

const liveUpdates: LiveUpdateCard[] = [
    {
        image: '/images/construction.jpg',
        location: 'Kampala',
        message: 'Site Inspection: Roof installation complete. Materials verified.'
    },
    {
        image: '/images/flowers.png',
        location: 'Entebbe',
        message: 'Flower Delivery: Fresh bouquet delivered to your loved one.'
    },
    {
        image: '/images/construction-site.png',
        location: 'Jinja',
        message: 'Property Visit: Construction site inspection report.'
    },
    {
        image: '/images/flowers.png',
        location: 'Kampala',
        message: 'Errand Complete: Documents collected and delivered on time.'
    }
];

export const HeroCarousel: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isTransitioning, setIsTransitioning] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setIsTransitioning(true);
            setTimeout(() => {
                setCurrentIndex((prevIndex) => (prevIndex + 1) % liveUpdates.length);
                setIsTransitioning(false);
            }, 600); // Match this with CSS transition duration
        }, 4000); // Change slide every 4 seconds

        return () => clearInterval(interval);
    }, []);

    const currentUpdate = liveUpdates[currentIndex];

    const handleDotClick = (index: number) => {
        if (index !== currentIndex) {
            setIsTransitioning(true);
            setTimeout(() => {
                setCurrentIndex(index);
                setIsTransitioning(false);
            }, 600);
        }
    };

    return (
        <>
            <style>{`
        @keyframes smoothFadeIn {
          from {
            opacity: 0;
            transform: scale(1.05);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes smoothFadeOut {
          from {
            opacity: 1;
            transform: scale(1);
          }
          to {
            opacity: 0;
            transform: scale(0.95);
          }
        }
        
        .carousel-image {
          transition: opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), 
                      transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .carousel-image.transitioning {
          opacity: 0;
        }
        
        .carousel-content {
          transition: opacity 0.6s ease-in-out, 
                      transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .carousel-content.transitioning {
          opacity: 0;
          transform: translateY(10px);
        }
      `}</style>

            <div className="relative animate-fade-in lg:block hidden">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform rotate-2 hover:rotate-0 transition-transform duration-500">
                    <img
                        src={currentUpdate.image}
                        alt="Live update"
                        className={`w-full h-auto object-cover carousel-image ${isTransitioning ? 'transitioning' : ''}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                        <div className={`bg-white/95 backdrop-blur-sm p-4 rounded-lg shadow-lg max-w-xs carousel-content ${isTransitioning ? 'transitioning' : ''}`}>
                            <div className="flex items-center gap-3 mb-2">
                                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                                <span className="text-xs font-bold uppercase text-slate-500">
                                    Live Update • {currentUpdate.location}
                                </span>
                            </div>
                            <p className="font-semibold text-slate-800 text-sm">
                                {currentUpdate.message}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Carousel Indicators */}
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2">
                    {liveUpdates.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => handleDotClick(index)}
                            className={`transition-all duration-500 ease-out ${index === currentIndex
                                ? 'bg-brand-gold w-8 h-2 rounded-full'
                                : 'bg-slate-300 hover:bg-slate-400 w-2 h-2 rounded-full'
                                }`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </>
    );
};
