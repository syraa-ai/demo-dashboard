import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route, Navigate, useLocation, useParams, useNavigate } from "react-router-dom"; // Added useParams and useNavigate
import { useState, useEffect } from "react";
import { supabase, getProfileById } from '@/integrations/supabase/client';
import type { Profile } from '@/integrations/supabase/client';

// Page imports
import Auth from "./pages/Auth";
import AuthCallback from "./pages/AuthCallback";
import NotFound from "./pages/NotFound";
import BookDemoPage from "./pages/BookDemoPage";
import Signup from "./pages/onboarding/Signup";
import OnboardingProfile from "./pages/onboarding/OnboardingProfile";

// Dashboard Components
import DashboardLayout from "./components/DashboardLayout";
import DashboardHome from "./pages/dashboard/DashboardHome";
import CallHistoryPage from "./pages/dashboard/CallHistoryPage";
import PatientRecordDetailView from "./pages/dashboard/PatientRecordDetailView";
import Dashboard from "./pages/Dashboard";
import AppointmentsPage from "./pages/dashboard/AppointmentsPage";

// Layout Components
import AppLayout from "./components/layouts/AppLayout";

// Create a new query client instance
const queryClient = new QueryClient();

// ScrollToTop component to handle scroll position on navigation
const ScrollToTop = () => {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  
  return null;
}

// Helper component for the legacy redirect
const PatientRecordRedirect = () => {
  const { id } = useParams<{ id: string }>();
  // Basic check in case id is somehow undefined
  const targetPath = id ? `/app/dashboard/call-history/${id}` : '/app/dashboard';
  return <Navigate to={targetPath} replace />;
};


const App = () => {
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [userProfile, setUserProfile] = useState<Profile | null>(null);
  const [redirectToOnboarding, setRedirectToOnboarding] = useState(false);
  const location = useLocation(); // Get location

  // Force dark mode for entire application
  useEffect(() => {
    // Apply dark mode globally
    document.documentElement.classList.add('dark');
    
    return () => {
      // Never remove dark mode class
    };
  }, []);

  useEffect(() => {
    // First set up the auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, currentSession) => {
        console.log("Auth state changed:", event);
        setSession(currentSession);
        
        if (currentSession?.user) {
          // Fetch user profile when session changes
          getProfileById(currentSession.user.id).then(profile => {
            setUserProfile(profile);
            // Check onboarding status after profile is fetched
            if (profile && !profile.onboarding_complete && location.pathname !== '/onboarding/profile') {
              console.log("User logged in but onboarding incomplete, setting redirect flag.");
              setRedirectToOnboarding(true);
            } else {
              setRedirectToOnboarding(false); // Ensure flag is false otherwise
            }
          });
        } else {
          setUserProfile(null);
        }
      }
    );

    // Then check for existing session
    const checkSession = async () => {
      try {
        // Configure Supabase storage to use localStorage
        const { data: { session: currentSession } } = await supabase.auth.getSession();
        setSession(currentSession);
        
        if (currentSession?.user) {
          // Fetch user profile on initial load
          const profile = await getProfileById(currentSession.user.id);
          setUserProfile(profile);
           // Check onboarding status on initial load
           if (profile && !profile.onboarding_complete && location.pathname !== '/onboarding/profile') {
             console.log("Initial load: User logged in but onboarding incomplete, setting redirect flag.");
             setRedirectToOnboarding(true);
           } else {
             setRedirectToOnboarding(false);
           }
        }
      } catch (error) {
        console.error("Error checking session:", error);
      } finally {
        setLoading(false);
      }
    };
    
    checkSession();

    // Clean up subscription
    return () => subscription.unsubscribe();
  }, []);

  // Protected route component that enforces the user flow
  const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
    if (!session) {
      console.log("No session in ProtectedRoute, redirecting to auth");
      return <Navigate to="/app/auth?redirect=dashboard" />;
    }
    
    return children;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-slate-900">
        <div className="w-16 h-16 border-4 border-t-brand-purple rounded-full animate-spin"></div>
      </div>
    );
  }

  // Render redirect if needed, before rendering the main app structure
  if (redirectToOnboarding) {
    console.log("Redirecting to /onboarding/profile...");
    return <Navigate to="/onboarding/profile" replace />;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <ScrollToTop />
        <Routes>
          {/* Root redirects to auth */}
          <Route path="/" element={
            !session ? <Navigate to="/auth" /> : <Navigate to="/app/dashboard" />
          } />

          {/* Direct auth routes at root level */}
          <Route path="/auth" element={
            !session ? <Auth /> : <Navigate to="/app/dashboard" />
          } />
          <Route path="/auth/callback" element={<AuthCallback />} />

          {/* Application Pages */}
          <Route path="/app" element={<AppLayout />}>
            {/* Authentication */}
            <Route path="auth" element={
              !session ? <Auth /> : <Navigate to="/app/dashboard" />
            } />
            <Route path="auth/callback" element={<AuthCallback />} />
            
            {/* Dashboard Root */}
            <Route path="dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            
            {/* Dashboard Pages with Dashboard Layout - Only keeping the functional ones */}
            <Route path="dashboard" element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }>
              <Route path="home" element={<DashboardHome />} />
              <Route path="call-history" element={<CallHistoryPage />} />
              <Route path="call-history/:id" element={<PatientRecordDetailView />} />
              <Route path="appointments" element={<AppointmentsPage />} />
            </Route>
            
            {/* Demo booking page */}
            <Route path="book-demo" element={<BookDemoPage />} />
          </Route>
          
          {/* Auth Callback routes */}
          <Route path="/auth/v1/callback" element={<AuthCallback />} />
          
          {/* Legacy Routes Redirects */}
          <Route path="/dashboard/*" element={<Navigate to="/app/dashboard" replace />} />
          <Route path="/app/dashboard/patient-records/:id" element={<PatientRecordRedirect />} />

          {/* Onboarding Routes */}
          <Route path="/onboarding/signup" element={<Signup />} />
          <Route path="/onboarding/profile" element={<OnboardingProfile />} />

          {/* Catch all unmatched routes */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
