
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { toast } from "@/components/ui/sonner";
import { 
  User, Lock, Mail, Bell, CreditCard, UserPlus, Users, LogOut, 
  GripVertical, Phone, HomeIcon, Globe, HeadphonesIcon, HelpCircle
} from 'lucide-react';
import { supabase, updateProfile, getProfileById } from '@/integrations/supabase/client';
import type { Profile } from '@/integrations/supabase/client';

const SettingsPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [saving, setSaving] = useState(false);
  
  // Form fields
  const [businessName, setBusinessName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [landlineNumber, setLandlineNumber] = useState('');
  const [address, setAddress] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [aiName, setAiName] = useState('');
  
  // Notification settings
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(true);
  const [appointmentReminders, setAppointmentReminders] = useState(true);
  const [marketingEmails, setMarketingEmails] = useState(false);
  
  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate('/auth');
        return;
      }
      
      setUserId(session.user.id);
      
      // Get user profile
      const userProfile = await getProfileById(session.user.id);
      if (userProfile) {
        setProfile(userProfile);
        setBusinessName(userProfile.business_name || '');
        setMobileNumber(userProfile.mobile_number || '');
        setLandlineNumber(userProfile.landline_number || '');
        setAddress(userProfile.address || '');
        setWebsiteUrl(userProfile.website_url || '');
        setAiName(userProfile.ai_name || 'Syraa');
      }
      
      setLoading(false);
    };
    
    checkAuth();
  }, [navigate]);
  
  const handleUpdateProfile = async () => {
    if (!userId) return;
    
    try {
      setSaving(true);
      
      const updates = {
        business_name: businessName,
        mobile_number: mobileNumber,
        landline_number: landlineNumber,
        address: address,
        website_url: websiteUrl,
        ai_name: aiName
      };
      
      const updatedProfile = await updateProfile(userId, updates);
      
      if (updatedProfile) {
        setProfile(updatedProfile);
        toast.success('Profile updated successfully');
      }
    } catch (error) {
      toast.error('Failed to update profile');
      console.error('Error updating profile:', error);
    } finally {
      setSaving(false);
    }
  };
  
  const handlePasswordReset = async () => {
    try {
      setSaving(true);
      
      const { error } = await supabase.auth.resetPasswordForEmail(
        profile?.email || '',
        {
          redirectTo: `${window.location.origin}/reset-password`,
        }
      );
      
      if (error) throw error;
      
      toast.success('Password reset instructions sent to your email');
    } catch (error) {
      toast.error('Failed to send password reset email');
      console.error('Error sending password reset:', error);
    } finally {
      setSaving(false);
    }
  };
  
  const handleLogout = async () => {
    try {
      setLoading(true);
      await supabase.auth.signOut();
      navigate('/');
    } catch (error) {
      console.error('Error signing out:', error);
      toast.error('Failed to sign out');
      setLoading(false);
    }
  };
  
  if (loading) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-64px)]">
        <div className="w-16 h-16 border-4 border-t-brand-purple rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-gray-600 mt-2">
          Manage your account settings and preferences
        </p>
      </div>
      
      <Tabs defaultValue="account" className="w-full">
        <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-8">
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="preferences">Preferences</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
        </TabsList>
        
        <TabsContent value="account">
          <div className="grid grid-cols-1 gap-8">
            {/* Profile Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="mr-2 h-5 w-5" />
                  Profile Information
                </CardTitle>
                <CardDescription>
                  Update your business details and contact information
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <Label htmlFor="business-name">Business Name</Label>
                  <Input
                    id="business-name"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Your business name"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <Label htmlFor="mobile-number">Mobile Number</Label>
                    <Input
                      id="mobile-number"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      placeholder="Your mobile number"
                    />
                  </div>
                  
                  <div className="space-y-3">
                    <Label htmlFor="landline-number">Landline Number</Label>
                    <Input
                      id="landline-number"
                      value={landlineNumber}
                      onChange={(e) => setLandlineNumber(e.target.value)}
                      placeholder="Your landline number"
                    />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Your business address"
                  />
                </div>
                
                <div className="space-y-3">
                  <Label htmlFor="website-url">Website URL</Label>
                  <Input
                    id="website-url"
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                    placeholder="Your website URL"
                  />
                </div>
              </CardContent>
              <CardFooter className="flex justify-end">
                <Button 
                  onClick={handleUpdateProfile}
                  className="gradient-button"
                  disabled={saving}
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </Button>
              </CardFooter>
            </Card>
            
            {/* Account Security */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Lock className="mr-2 h-5 w-5" />
                  Account Security
                </CardTitle>
                <CardDescription>
                  Manage your password and account security settings
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Email Address</h4>
                    <p className="text-sm text-gray-500">{profile?.email || 'No email set'}</p>
                  </div>
                  <Button variant="outline" disabled>Change Email</Button>
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Password</h4>
                    <p className="text-sm text-gray-500">Last changed 3 months ago</p>
                  </div>
                  <Button 
                    variant="outline"
                    onClick={handlePasswordReset}
                    disabled={saving}
                  >
                    Reset Password
                  </Button>
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Two-Factor Authentication</h4>
                    <p className="text-sm text-gray-500">Add an extra layer of security</p>
                  </div>
                  <Button variant="outline" disabled>Enable</Button>
                </div>
              </CardContent>
            </Card>
            
            {/* Sign Out */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-red-500">
                  <LogOut className="mr-2 h-5 w-5" />
                  Sign Out
                </CardTitle>
                <CardDescription>
                  Sign out of your account on this device
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  variant="destructive" 
                  className="w-full sm:w-auto"
                  onClick={handleLogout}
                >
                  Sign Out
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="preferences">
          <div className="grid grid-cols-1 gap-8">
            {/* AI Agent Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <HeadphonesIcon className="mr-2 h-5 w-5" />
                  AI Agent Settings
                </CardTitle>
                <CardDescription>
                  Customize your AI voice agent's name and behavior
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <Label htmlFor="ai-name">AI Assistant Name</Label>
                  <Input
                    id="ai-name"
                    value={aiName}
                    onChange={(e) => setAiName(e.target.value)}
                    placeholder="Name your AI assistant"
                  />
                  <p className="text-sm text-gray-500">
                    This name will be used when the AI introduces itself to callers
                  </p>
                </div>
                
                <div className="space-y-3">
                  <Label>AI Voice Settings</Label>
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => navigate('/dashboard/ai-playground')}
                  >
                    Configure in AI Playground
                  </Button>
                </div>
              </CardContent>
              <CardFooter className="flex justify-end">
                <Button 
                  onClick={handleUpdateProfile}
                  className="gradient-button"
                  disabled={saving}
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </Button>
              </CardFooter>
            </Card>
            
            {/* Notification Preferences */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Bell className="mr-2 h-5 w-5" />
                  Notification Preferences
                </CardTitle>
                <CardDescription>
                  Choose how you want to be notified
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Email Notifications</Label>
                      <p className="text-sm text-gray-500">Receive notifications via email</p>
                    </div>
                    <Switch
                      checked={emailNotifications}
                      onCheckedChange={setEmailNotifications}
                    />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>SMS Notifications</Label>
                      <p className="text-sm text-gray-500">Receive notifications via SMS</p>
                    </div>
                    <Switch
                      checked={smsNotifications}
                      onCheckedChange={setSmsNotifications}
                    />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Appointment Reminders</Label>
                      <p className="text-sm text-gray-500">Get reminders for upcoming appointments</p>
                    </div>
                    <Switch
                      checked={appointmentReminders}
                      onCheckedChange={setAppointmentReminders}
                    />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Marketing Emails</Label>
                      <p className="text-sm text-gray-500">Receive updates and promotional emails</p>
                    </div>
                    <Switch
                      checked={marketingEmails}
                      onCheckedChange={setMarketingEmails}
                    />
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-end">
                <Button 
                  variant="outline"
                  disabled={saving}
                >
                  {saving ? 'Saving...' : 'Save Preferences'}
                </Button>
              </CardFooter>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="billing">
          <div className="grid grid-cols-1 gap-8">
            {/* Current Plan */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CreditCard className="mr-2 h-5 w-5" />
                  Current Plan
                </CardTitle>
                <CardDescription>
                  Your current subscription plan and details
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-brand-purple/5 p-4 rounded-lg border border-brand-purple/20">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-lg">
                        {profile?.plan_type === 'doctor' ? 'Doctor Plan' : 
                         profile?.plan_type === 'clinic' ? 'Clinic Plan' : 
                         profile?.plan_type === 'enterprise' ? 'Enterprise Plan' : 'Basic Plan'}
                      </h3>
                      <p className="text-brand-purple font-medium">
                        {profile?.plan_type === 'doctor' ? '₹16,000' : 
                         profile?.plan_type === 'clinic' ? '₹20,000' : 
                         profile?.plan_type === 'enterprise' ? '₹40,000' : '₹0'}/month
                      </p>
                    </div>
                    <div className="bg-brand-purple text-white text-xs font-medium py-1 px-2 rounded">
                      Active
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="text-sm text-gray-600">Renews on April 22, 2025</p>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-medium">Plan Features:</h4>
                  <ul className="space-y-1 text-sm text-gray-600">
                    {profile?.plan_type === 'doctor' && (
                      <>
                        <li className="flex items-center">
                          <span className="h-1.5 w-1.5 rounded-full bg-brand-purple mr-2"></span>
                          AI voice agent for a single number
                        </li>
                        <li className="flex items-center">
                          <span className="h-1.5 w-1.5 rounded-full bg-brand-purple mr-2"></span>
                          Up to 300 calls per month
                        </li>
                        <li className="flex items-center">
                          <span className="h-1.5 w-1.5 rounded-full bg-brand-purple mr-2"></span>
                          Basic appointment scheduling
                        </li>
                      </>
                    )}
                    
                    {profile?.plan_type === 'clinic' && (
                      <>
                        <li className="flex items-center">
                          <span className="h-1.5 w-1.5 rounded-full bg-brand-purple mr-2"></span>
                          AI voice agent for multiple numbers
                        </li>
                        <li className="flex items-center">
                          <span className="h-1.5 w-1.5 rounded-full bg-brand-purple mr-2"></span>
                          Up to 1000 calls per month
                        </li>
                        <li className="flex items-center">
                          <span className="h-1.5 w-1.5 rounded-full bg-brand-purple mr-2"></span>
                          Advanced appointment scheduling
                        </li>
                        <li className="flex items-center">
                          <span className="h-1.5 w-1.5 rounded-full bg-brand-purple mr-2"></span>
                          Email and SMS notifications
                        </li>
                      </>
                    )}
                    
                    {profile?.plan_type === 'enterprise' && (
                      <>
                        <li className="flex items-center">
                          <span className="h-1.5 w-1.5 rounded-full bg-brand-purple mr-2"></span>
                          Multiple AI voice agents
                        </li>
                        <li className="flex items-center">
                          <span className="h-1.5 w-1.5 rounded-full bg-brand-purple mr-2"></span>
                          Unlimited calls
                        </li>
                        <li className="flex items-center">
                          <span className="h-1.5 w-1.5 rounded-full bg-brand-purple mr-2"></span>
                          Complete EMR integration
                        </li>
                        <li className="flex items-center">
                          <span className="h-1.5 w-1.5 rounded-full bg-brand-purple mr-2"></span>
                          24/7 dedicated support
                        </li>
                      </>
                    )}
                  </ul>
                </div>
              </CardContent>
              <CardFooter className="flex justify-end space-x-3">
                <Button variant="outline">Change Plan</Button>
              </CardFooter>
            </Card>
            
            {/* Payment Methods */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CreditCard className="mr-2 h-5 w-5" />
                  Payment Methods
                </CardTitle>
                <CardDescription>
                  Manage your payment methods and billing information
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="bg-blue-500/20 p-2 rounded">
                        <CreditCard className="h-5 w-5 text-blue-500" />
                      </div>
                      <div>
                        <p className="font-medium">**** **** **** 4242</p>
                        <p className="text-sm text-gray-500">Expires 04/26</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Button variant="ghost" size="sm">Edit</Button>
                      <Button variant="ghost" size="sm" className="text-red-500">Remove</Button>
                    </div>
                  </div>
                  
                  <Button variant="outline" className="w-full">
                    Add Payment Method
                  </Button>
                </div>
              </CardContent>
            </Card>
            
            {/* Billing History */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <GripVertical className="mr-2 h-5 w-5" />
                  Billing History
                </CardTitle>
                <CardDescription>
                  View your past invoices and billing history
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between py-3 border-b">
                    <div>
                      <p className="font-medium">April 2025</p>
                      <p className="text-sm text-gray-500">Invoice #INV-2025-004</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">₹20,000</p>
                      <p className="text-sm text-green-600">Paid</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between py-3 border-b">
                    <div>
                      <p className="font-medium">March 2025</p>
                      <p className="text-sm text-gray-500">Invoice #INV-2025-003</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">₹20,000</p>
                      <p className="text-sm text-green-600">Paid</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between py-3">
                    <div>
                      <p className="font-medium">February 2025</p>
                      <p className="text-sm text-gray-500">Invoice #INV-2025-002</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">₹20,000</p>
                      <p className="text-sm text-green-600">Paid</p>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="justify-center">
                <Button variant="link">View All Invoices</Button>
              </CardFooter>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SettingsPage;
