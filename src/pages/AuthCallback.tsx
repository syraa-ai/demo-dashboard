import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { supabase, getProfileById } from '@/integrations/supabase/client';

const AuthCallback = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleAuthCallback = async () => {
      try {
        setLoading(true);
        
        // Extract code from URL query parameters
        const searchParams = new URLSearchParams(location.search);
        const code = searchParams.get('code');
        
        // If we have a code, exchange it for a session
        if (code) {
          console.log("Authorization code found, exchanging for session");
          const { data, error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);
          
          if (exchangeError) {
            throw exchangeError;
          }
          
          // If we now have a session, the user is authenticated.
          // Navigate to the main dashboard. App.tsx will handle onboarding redirect if needed.
          if (data.session) {
            console.log("Session established via code exchange, navigating to dashboard.");
            navigate('/app/dashboard', { replace: true });
            return; // Exit after navigation
          }
        }

        // Check for existing session (e.g., user refreshed the callback page)
        const { data: { session } } = await supabase.auth.getSession();
        
        if (session) {
          console.log("Session found, checking if user exists");
          // If a session exists, navigate to dashboard. App.tsx handles onboarding.
          console.log("Existing session found on callback page, navigating to dashboard.");
          navigate('/app/dashboard', { replace: true });
          return; // Exit after navigation
        }

        // If no code and no session, go back to auth
        navigate('/app/auth');
      } catch (error: any) {
        console.error("Auth callback error:", error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    
    handleAuthCallback();
  }, [navigate, location]);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-t-brand-purple rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Logging in...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 text-red-500 mx-auto">❌</div>
          <p className="mt-4 text-red-600">Authentication error: {error}</p>
          <button 
            onClick={() => navigate('/app/auth')}
            className="mt-4 px-4 py-2 bg-brand-purple text-white rounded-md"
          >
            Go back to login
          </button>
        </div>
      </div>
    );
  }

  return null;
};

export default AuthCallback;