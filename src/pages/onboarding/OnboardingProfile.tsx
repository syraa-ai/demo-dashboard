import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea'; // For address
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from '@/components/ui/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"; // For plan_type, payment_status

const OnboardingProfile: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);

  // Form state
  const [businessName, setBusinessName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [landlineNumber, setLandlineNumber] = useState('');
  const [address, setAddress] = useState('');
  const [doctorId, setDoctorId] = useState('');
  const [emailNotify, setEmailNotify] = useState(''); // Using email_notify column

  // Fetch user ID on component mount
  useEffect(() => {
    const fetchUser = async () => {
      const { data: { session }, error: sessionError } = await supabase.auth.getSession();
      if (sessionError) {
        console.error("Error fetching session:", sessionError);
        setError("Could not retrieve user session. Please try logging in again.");
        // Optionally redirect to login if no session
        // navigate('/login');
        return;
      }
      if (session?.user) {
        setUserId(session.user.id);
        // Pre-fill email field if needed, though it's usually for notifications
        setEmailNotify(session.user.email || '');
      } else {
        setError("No active user session found. Please sign up or log in.");
        // Redirect to signup or login if no user
         navigate('/onboarding/signup'); // Or '/login'
      }
    };
    fetchUser();
  }, [navigate]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!userId) {
      setError("User ID not found. Cannot update profile.");
      toast({ title: "Error", description: "User session not found.", variant: "destructive" });
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const { error: updateError } = await supabase
        .from('profiles')
        .update({
          business_name: businessName,
          mobile_number: mobileNumber,
          landline_number: landlineNumber,
          address: address,
          doctor_id: doctorId,
          email_notify: emailNotify,
          onboarding_complete: true, // Mark onboarding as complete
          updated_at: new Date().toISOString(), // Explicitly set updated_at
        })
        .eq('id', userId); // Match the profile row with the authenticated user's ID

      if (updateError) {
        throw updateError;
      }

      toast({
        title: "Profile Updated",
        description: "Your onboarding information has been saved.",
      });
      // Navigate to sign-in page after successful onboarding, as requested
      // User might need to verify email first depending on Supabase settings.
      navigate('/app/dashboard'); // Navigate directly to the dashboard after onboarding

    } catch (err: any) {
      console.error('Profile update error:', err);
      const errorMessage = err.message || 'Failed to update profile. Please try again.';
      setError(errorMessage);
      toast({
        title: "Update Failed",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // Render loading state or form
  if (!userId && !error) {
      return <div className="flex justify-center items-center min-h-screen">Loading user data...</div>; // Or a spinner component
  }


  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 py-12">
      <Card className="w-full max-w-2xl mx-4">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">Complete Your Profile</CardTitle>
          <CardDescription>Tell us a bit more about your business.</CardDescription>
        </CardHeader>
        <CardContent>
          {error && <p className="text-sm text-red-600 dark:text-red-400 mb-4 text-center">{error}</p>}
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Column 1 */}
              <div className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="businessName">Business Name</Label>
                  <Input id="businessName" value={businessName} onChange={(e) => setBusinessName(e.target.value)} required disabled={loading} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="mobileNumber">Mobile Number</Label>
                  <Input id="mobileNumber" type="tel" value={mobileNumber} onChange={(e) => setMobileNumber(e.target.value)} required disabled={loading} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="landlineNumber">Landline Number</Label>
                  <Input id="landlineNumber" type="tel" value={landlineNumber} onChange={(e) => setLandlineNumber(e.target.value)} disabled={loading} />
                </div>
                 <div className="grid gap-2">
                    <Label htmlFor="address">Address</Label>
                    <Textarea id="address" value={address} onChange={(e) => setAddress(e.target.value)} required disabled={loading} />
                 </div>
              </div>

              {/* Column 2 */}
              <div className="grid gap-4">
                 <div className="grid gap-2">
                  <Label htmlFor="doctorId">Doctor ID / Name</Label>
                  <Input id="doctorId" value={doctorId} onChange={(e) => setDoctorId(e.target.value)} required disabled={loading} />
                  {/* <p className="text-xs text-muted-foreground">Enter the primary doctor's ID or name.</p> */}
                </div>
                 <div className="grid gap-2">
                  <Label htmlFor="emailNotify">Notification Email</Label>
                  <Input id="emailNotify" type="email" value={emailNotify} onChange={(e) => setEmailNotify(e.target.value)} required disabled={loading} />
                   <p className="text-xs text-muted-foreground">Email for receiving notifications.</p>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="mt-8 flex justify-end">
              <Button type="submit" className="w-full md:w-auto" disabled={loading || !userId}>
                {loading ? 'Saving Profile...' : 'Complete Onboarding'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default OnboardingProfile;