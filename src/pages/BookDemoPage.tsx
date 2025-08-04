import React, { useEffect } from 'react';
import { ArrowLeft, CalendarClock, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const BookDemoPage = () => {
  const navigate = useNavigate();
  const calendarUrl = 'https://cal.com/syraa-ai/demo';

  // Ensure light mode is applied
  useEffect(() => {
    document.documentElement.classList.remove('dark');
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex flex-col">
      <header className="py-4">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <button 
                onClick={() => navigate('/')}
                className="text-gray-600 hover:text-brand-purple flex items-center"
              >
                <ArrowLeft size={18} className="mr-2" />
                Back to Home
              </button>
            </div>
            <div>
              <h1 className="text-2xl font-bold gradient-text">Syraa AI</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="flex-grow container mx-auto px-4 md:px-6 py-12 flex justify-center items-center">
        <div className="glass-card p-8 rounded-xl shadow-lg max-w-md w-full backdrop-blur-md bg-white/60 border border-white/20">
          <div className="text-center space-y-6">
            <CalendarClock size={64} className="mx-auto text-brand-purple" />
            
            <h2 className="text-2xl font-bold text-gray-800">Book a Demo</h2>
            
            <p className="text-gray-600">
              Experience how Syraa AI can transform your healthcare practice with our voice assistant technology.
            </p>
            
            <Button
              className="w-full py-6 bg-gradient-to-r from-brand-purple to-blue-600 hover:from-brand-purple/90 hover:to-blue-700 transition-all text-white"
              onClick={() => window.open(calendarUrl, '_blank')}
            >
              <CalendarClock size={20} className="mr-2" />
              Schedule Your Demo
            </Button>
            
            <p className="text-sm text-gray-500 flex items-center justify-center">
              <ExternalLink size={14} className="mr-1" />
              <a 
                href={calendarUrl}
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:underline"
              >
                {calendarUrl}
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDemoPage;