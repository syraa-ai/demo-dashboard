
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { CalendarIcon, PhoneCall, Calendar, Clock, CheckCircle2, XCircle, Loader2, BarChart2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';

// Sample data for charts
const callData = [
  { name: 'Mon', calls: 12 },
  { name: 'Tue', calls: 19 },
  { name: 'Wed', calls: 15 },
  { name: 'Thu', calls: 22 },
  { name: 'Fri', calls: 25 },
  { name: 'Sat', calls: 10 },
  { name: 'Sun', calls: 5 },
];

const appointmentData = [
  { name: 'Mon', appointments: 4 },
  { name: 'Tue', appointments: 7 },
  { name: 'Wed', appointments: 5 },
  { name: 'Thu', calls: 10 },
  { name: 'Fri', appointments: 12 },
  { name: 'Sat', appointments: 8 },
  { name: 'Sun', appointments: 2 },
];

const callStatusData = [
  { name: 'Answered', value: 75 },
  { name: 'Missed', value: 10 },
  { name: 'Voicemail', value: 15 },
];

const callDurationData = [
  { name: '<1 min', value: 20 },
  { name: '1-3 mins', value: 45 },
  { name: '3-5 mins', value: 25 },
  { name: '>5 mins', value: 10 },
];

const COLORS = ['#8884d8', '#ff5252', '#82ca9d', '#ffc658'];

const AnalyticsPage = () => {
  const navigate = useNavigate();
  const [timeRange, setTimeRange] = useState('week');
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);
  const [stats, setStats] = useState({
    totalCalls: 0,
    totalAppointments: 0,
    conversionRate: 0,
    avgCallDuration: '1m 30s'
  });
  
  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate('/auth');
        return;
      }
      
      setUserId(session.user.id);
      
      // In a real app, fetch actual statistics
      // Here we just simulate loading time
      setTimeout(() => {
        setStats({
          totalCalls: 108,
          totalAppointments: 48,
          conversionRate: 44,
          avgCallDuration: '2m 12s'
        });
        setLoading(false);
      }, 800);
    };
    
    checkAuth();
  }, [navigate]);
  
  if (loading) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-64px)]">
        <div className="w-16 h-16 border-4 border-t-brand-purple rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Analytics Dashboard</h1>
          <p className="text-gray-600 mt-1">
            Track your calls, appointments, and performance metrics
          </p>
        </div>
        <div className="mt-4 md:mt-0">
          <Select
            value={timeRange}
            onValueChange={setTimeRange}
          >
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Time Range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="day">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="quarter">This Quarter</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Total Calls</p>
                <h4 className="text-3xl font-bold mt-1">{stats.totalCalls}</h4>
              </div>
              <div className="bg-brand-purple/10 p-3 rounded-full">
                <PhoneCall className="h-6 w-6 text-brand-purple" />
              </div>
            </div>
            <div className="mt-4 text-xs text-green-600 flex items-center">
              <span className="font-medium">↑ 12%</span>
              <span className="text-gray-500 ml-1">vs previous {timeRange}</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Appointments</p>
                <h4 className="text-3xl font-bold mt-1">{stats.totalAppointments}</h4>
              </div>
              <div className="bg-blue-400/10 p-3 rounded-full">
                <Calendar className="h-6 w-6 text-blue-500" />
              </div>
            </div>
            <div className="mt-4 text-xs text-green-600 flex items-center">
              <span className="font-medium">↑ 18%</span>
              <span className="text-gray-500 ml-1">vs previous {timeRange}</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Conversion Rate</p>
                <h4 className="text-3xl font-bold mt-1">{stats.conversionRate}%</h4>
              </div>
              <div className="bg-green-400/10 p-3 rounded-full">
                <CheckCircle2 className="h-6 w-6 text-green-500" />
              </div>
            </div>
            <div className="mt-4 text-xs text-green-600 flex items-center">
              <span className="font-medium">↑ 5%</span>
              <span className="text-gray-500 ml-1">vs previous {timeRange}</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Avg Call Duration</p>
                <h4 className="text-3xl font-bold mt-1">{stats.avgCallDuration}</h4>
              </div>
              <div className="bg-amber-400/10 p-3 rounded-full">
                <Clock className="h-6 w-6 text-amber-500" />
              </div>
            </div>
            <div className="mt-4 text-xs text-red-600 flex items-center">
              <span className="font-medium">↓ 3%</span>
              <span className="text-gray-500 ml-1">vs previous {timeRange}</span>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Charts */}
      <Tabs defaultValue="overview" className="w-full mt-8">
        <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-8">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="calls">Calls</TabsTrigger>
          <TabsTrigger value="appointments">Appointments</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Call Trends */}
            <Card>
              <CardHeader>
                <CardTitle>Call & Appointment Trends</CardTitle>
                <CardDescription>Overview of daily call and appointment volumes</CardDescription>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={callData}
                      margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="calls" stroke="#8884d8" activeDot={{ r: 8 }} />
                      <Line type="monotone" dataKey="appointments" stroke="#82ca9d" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            
            {/* Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Call Status Distribution</CardTitle>
                <CardDescription>Breakdown of call outcomes</CardDescription>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={callStatusData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      >
                        {callStatusData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="calls">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Call Volume */}
            <Card>
              <CardHeader>
                <CardTitle>Call Volume by Day</CardTitle>
                <CardDescription>Number of calls received per day</CardDescription>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={callData}
                      margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="calls" fill="#8884d8" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            
            {/* Call Duration */}
            <Card>
              <CardHeader>
                <CardTitle>Call Duration Distribution</CardTitle>
                <CardDescription>Breakdown of call durations</CardDescription>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={callDurationData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      >
                        {callDurationData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="appointments">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Appointment Volume */}
            <Card>
              <CardHeader>
                <CardTitle>Appointments by Day</CardTitle>
                <CardDescription>Number of appointments scheduled per day</CardDescription>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={appointmentData}
                      margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="appointments" fill="#82ca9d" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            
            {/* Conversion Rate */}
            <Card>
              <CardHeader>
                <CardTitle>Call to Appointment Conversion</CardTitle>
                <CardDescription>Percentage of calls resulting in appointments</CardDescription>
              </CardHeader>
              <CardContent className="pt-4 flex flex-col items-center justify-center h-80">
                <div className="relative h-48 w-48">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-5xl font-bold text-brand-purple">44%</div>
                  </div>
                  <div className="h-full w-full rounded-full border-8 border-brand-purple/30">
                    <div 
                      className="h-full w-full rounded-full border-8 border-t-brand-purple border-r-brand-purple border-b-transparent border-l-transparent"
                      style={{ transform: 'rotate(45deg)' }}
                    ></div>
                  </div>
                </div>
                <p className="mt-6 text-gray-600 text-center">
                  44% of your calls result in scheduled appointments, which is 5% above industry average.
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AnalyticsPage;
