import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../integrations/supabase/client'; // Assuming client path based on structure
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from '@/components/ui/use-toast'; // Assuming toast is set up

const Signup: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [signupSuccess, setSignupSuccess] = useState(false); // Added state for success message

  const handleSignup = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Attempt to sign up the user with Supabase Auth
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        // Supabase handles email verification based on project settings.
        // If verification is enabled, the user will receive an email.
        // We navigate to the profile page regardless, as per the request.
      });

      if (signUpError) {
        throw signUpError; // Throw error to be caught below
      }

      // 

      // Check if user data exists in the response
      if (data.user) {
        console.log('Signup successful. Showing email verification message.');
        setSignupSuccess(true); // Set success state to show message
        // Remove previous toast and navigation attempts
      } else if (data.session && !data.user) {
        // Handle case where session exists but user is null (might happen with email verification pending)
        console.log('Signup initiated, email verification likely required.');
        setSignupSuccess(true); // Show email verification message
      }
      else {
         // Handle unexpected cases where user data might be missing without an error
         console.error("Signup response did not contain user data.");
         setError("An unexpected error occurred during signup.");
         toast({
            title: "Signup Error",
            description: "An unexpected error occurred. Please try again.",
            variant: "destructive",
         });
      }

    } catch (err: any) {
      // Catch and display any errors during the signup process
      console.error('Signup error:', err);
      const errorMessage = err.message || 'Failed to sign up. Please try again.';
      setError(errorMessage);
      toast({
        title: "Signup Failed",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      // Reset loading state regardless of outcome
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
      <Card className="w-full max-w-md mx-4">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">
            {signupSuccess ? 'Check Your Email' : 'Create Account'}
          </CardTitle>
          {!signupSuccess && (
            <CardDescription>Enter your email and password to get started.</CardDescription>
          )}
        </CardHeader>
        <CardContent>
          {signupSuccess ? (
            <div className="text-center space-y-4">
              <p>Account creation initiated successfully!</p>
              <p>Please check your email inbox (and spam folder) for a verification link to activate your account.</p>
              {/* Optionally add a button to resend email later */}
            </div>
          ) : (
            <form onSubmit={handleSignup}>
              <div className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  aria-describedby="email-error"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                  minLength={6} // Enforce Supabase default minimum password length
                  aria-describedby="password-error"
                />
                 <p className="text-xs text-muted-foreground">Password must be at least 6 characters long.</p>
              </div>
              {error && <p id="email-error" className="text-sm text-red-600 dark:text-red-400">{error}</p>}
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'Creating Account...' : 'Create Account'}
              </Button>
            </div>
          </form>
          )} {/* <-- Added missing closing parenthesis for the ternary operator */}
        </CardContent>
      </Card>
    </div>
  );
};

export default Signup;