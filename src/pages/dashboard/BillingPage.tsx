
import React, { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CreditCard, CheckCircle, Download, Clock, ArrowRight } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';
import { Separator } from '@/components/ui/separator';
import { toast } from "@/components/ui/sonner";

const plans = {
  doctor: {
    name: 'Doctor Plan',
    price: '₹16,000',
    features: [
      'Virtual AI receptionist',
      'Appointment scheduling',
      'Call transcription',
      'Basic analytics'
    ]
  },
  clinic: {
    name: 'Clinic Plan',
    price: '₹20,000',
    features: [
      'All Doctor Plan features',
      'Multiple doctor support',
      'Advanced analytics',
      'Patient follow-ups'
    ]
  },
  enterprise: {
    name: 'Enterprise Plan',
    price: '₹40,000',
    features: [
      'All Clinic Plan features',
      'Custom AI voice training',
      'API integrations',
      'Dedicated support'
    ]
  }
};

const BillingPage = () => {
  const { profile } = useOutletContext<{ profile: any }>();
  const [currentPlan, setCurrentPlan] = useState<string>('doctor');
  const [nextBillingDate, setNextBillingDate] = useState<string>('');
  const [invoices, setInvoices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchBillingData = async () => {
      try {
        if (profile?.plan_type) {
          setCurrentPlan(profile.plan_type);
        }
        
        // Set a mock next billing date (1 month from now)
        const today = new Date();
        today.setMonth(today.getMonth() + 1);
        setNextBillingDate(today.toLocaleDateString());
        
        // Mock invoices data
        setInvoices([
          {
            id: 'INV-001',
            date: new Date(2025, 3, 1).toLocaleDateString(),
            amount: '₹16,000',
            status: 'paid'
          },
          {
            id: 'INV-002',
            date: new Date(2025, 2, 1).toLocaleDateString(),
            amount: '₹16,000',
            status: 'paid'
          },
          {
            id: 'INV-003',
            date: new Date(2025, 1, 1).toLocaleDateString(),
            amount: '₹16,000',
            status: 'paid'
          }
        ]);
        
      } catch (error) {
        console.error('Error fetching billing data:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchBillingData();
  }, [profile]);
  
  const handleChangePlan = () => {
    toast.info('Contact support to change your plan');
  };
  
  const handleCancelSubscription = () => {
    toast.info('Contact our support team to cancel your subscription');
  };
  
  const handleDownloadInvoice = (id: string) => {
    toast.success(`Invoice ${id} downloaded successfully`);
  };

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-2xl font-bold text-white">Billing & Subscription</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Current Plan Details */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-gray-800 border-gray-700 shadow-md overflow-hidden">
            <CardHeader className="bg-gray-800/50">
              <CardTitle className="text-white">Current Plan</CardTitle>
              <CardDescription className="text-gray-300">Your subscription details</CardDescription>
            </CardHeader>
            
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-bold text-white">{plans[currentPlan as keyof typeof plans]?.name || 'Basic Plan'}</h3>
                  <p className="text-gray-300 mt-1">{plans[currentPlan as keyof typeof plans]?.price || '₹16,000'}/month</p>
                </div>
                <Badge className="bg-green-900 text-green-300">{profile?.payment_status === 'completed' ? 'Active' : 'Pending'}</Badge>
              </div>
              
              <div className="space-y-4">
                <div className="bg-gray-700/30 p-4 rounded-lg">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-300">Next billing date</span>
                    <span className="text-gray-200 font-medium">{nextBillingDate}</span>
                  </div>
                </div>
                
                <div className="bg-gray-700/30 p-4 rounded-lg">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-300">Payment method</span>
                    <span className="flex items-center text-gray-200 font-medium">
                      <CreditCard size={16} className="mr-2" />
                      •••• •••• •••• 4242
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="mt-6">
                <h4 className="text-white font-medium mb-3">Plan includes:</h4>
                <ul className="space-y-2">
                  {plans[currentPlan as keyof typeof plans]?.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle size={16} className="text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
            
            <CardFooter className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-gray-700 bg-gray-800/50">
              <Button 
                variant="outline" 
                className="w-full sm:w-auto border-gray-600 text-gray-200 hover:bg-gray-700"
                onClick={handleChangePlan}
              >
                Change Plan
              </Button>
              <Button 
                variant="outline" 
                className="w-full sm:w-auto border-gray-600 text-gray-200 hover:bg-gray-700"
                onClick={handleCancelSubscription}
              >
                Cancel Subscription
              </Button>
            </CardFooter>
          </Card>
          
          {/* Billing History */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Billing History</CardTitle>
              <CardDescription className="text-gray-300">Recent invoices and payments</CardDescription>
            </CardHeader>
            <CardContent>
              {invoices.length > 0 ? (
                <div className="space-y-4">
                  {invoices.map((invoice) => (
                    <div key={invoice.id} className="flex items-center justify-between py-3 border-b border-gray-700">
                      <div>
                        <p className="font-medium text-gray-200">{invoice.id}</p>
                        <p className="text-sm text-gray-400">{invoice.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-gray-200">{invoice.amount}</p>
                        <div className="flex items-center mt-1">
                          {invoice.status === 'paid' ? (
                            <Badge variant="outline" className="bg-green-900/20 text-green-400 border-green-700">
                              <CheckCircle size={12} className="mr-1" /> Paid
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="bg-yellow-900/20 text-yellow-400 border-yellow-700">
                              <Clock size={12} className="mr-1" /> Pending
                            </Badge>
                          )}
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="ml-2 text-gray-300 hover:text-white"
                            onClick={() => handleDownloadInvoice(invoice.id)}
                          >
                            <Download size={14} />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-300">No billing history available yet</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
        
        {/* Plan Options */}
        <div>
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Available Plans</CardTitle>
              <CardDescription className="text-gray-300">
                Other subscription options
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {Object.entries(plans).map(([key, plan]) => (
                <div 
                  key={key}
                  className={`p-4 rounded-lg border ${
                    key === currentPlan 
                      ? 'border-brand-purple bg-brand-purple/10' 
                      : 'border-gray-700 bg-gray-800'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className={`font-medium ${key === currentPlan ? 'text-brand-purple' : 'text-white'}`}>
                        {plan.name}
                        {key === currentPlan && (
                          <span className="ml-2 text-xs bg-brand-purple/20 text-brand-purple py-0.5 px-2 rounded">
                            Current
                          </span>
                        )}
                      </h4>
                      <p className="text-gray-300 mt-1">{plan.price}/month</p>
                    </div>
                  </div>
                  <Button 
                    variant={key === currentPlan ? "default" : "outline"}
                    size="sm"
                    className={`mt-3 ${
                      key === currentPlan 
                        ? 'bg-brand-purple hover:bg-brand-purple/90' 
                        : 'border-gray-600 text-gray-200 hover:bg-gray-700'
                    }`}
                    disabled={key === currentPlan}
                    onClick={handleChangePlan}
                  >
                    {key === currentPlan ? 'Current Plan' : 'Switch Plan'}
                  </Button>
                </div>
              ))}
            </CardContent>
            <CardFooter className="flex justify-center border-t border-gray-700">
              <Button variant="link" className="text-brand-purple">
                Compare all plans <ArrowRight size={14} className="ml-1" />
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default BillingPage;
