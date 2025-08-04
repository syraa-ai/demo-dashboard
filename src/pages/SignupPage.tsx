
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import OnboardingProcess from '@/components/OnboardingProcess';
import { toast } from "@/components/ui/sonner";

const SignupPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState<string>("doctor");
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  
  // Check if user is logged in and get plan from URL
  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      // Get plan from URL query params
      const params = new URLSearchParams(location.search);
      const planParam = params.get('plan');
      if (planParam && (planParam === 'doctor' || planParam === 'clinic' || planParam === 'enterprise')) {
        setSelectedPlan(planParam);
      }

      if (session?.user) {
        setUserId(session.user.id);
        
        // Check if user already has a profile with business_name (onboarded)
        const { data, error } = await supabase
          .from('profiles')
          .select('business_name, plan_type')
          .eq('id', session.user.id)
          .single();
          
        if (!error && data?.business_name && data?.plan_type) {
          // User is already onboarded, redirect to dashboard
          toast.info("You've already completed onboarding");
          navigate('/dashboard');
          return;
        }
        
        setLoading(false);
      } else {
        // If not logged in, redirect to login with plan parameter
        navigate(`/auth?redirect=signup&plan=${selectedPlan}`);
      }
    };
    
    checkAuth();
  }, [location, navigate, selectedPlan]);
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-t-brand-purple rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-purple-50 to-blue-50 flex flex-col">
      {/* Header */}
      <header className="nav-glass py-4">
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
      
      <div className="flex-grow container mx-auto py-8">
        <div className="glass-card rounded-xl p-8 max-w-2xl mx-auto border border-white/50 shadow-xl">
          <h1 className="text-2xl font-bold mb-8 text-center">
            Set Up Your {selectedPlan === 'doctor' ? 'Doctor' : selectedPlan === 'clinic' ? 'Clinic' : 'Hospital'} Account
          </h1>
          
          {userId && <OnboardingProcess planType={selectedPlan} userId={userId} />}
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
