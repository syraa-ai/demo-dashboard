import React, { useState, useEffect, useCallback, useRef } from 'react';
import { supabase, CallHistory } from '@/integrations/supabase/client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, User, Phone, DollarSign, Loader2, Search, Filter, CheckCircle, XCircle } from 'lucide-react';
import { format, isToday, isPast, isTomorrow, parseISO } from 'date-fns';
import { Link } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const CallHistoryPage = () => {
  const [records, setRecords] = useState<CallHistory[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'appointments' | 'calls'>('all');
  const subscriptionRef = useRef<any>(null);
  
  const fetchRecords = useCallback(async () => {
    try {
      setLoading(true);
      
      // Get the current user ID from the session
      const { data: { session } } = await supabase.auth.getSession();
      const userId = session?.user?.id;
      
      if (!userId) {
        console.error('No authenticated user found');
        return;
      }
      
      // Query filtered by the current user's ID
      const { data: recordsData, error: recordsError } = await supabase
        .from('call_history')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });
      
      if (recordsError) {
        throw recordsError;
      }
      
      console.log("DEBUG - Call history fetched from Supabase:", recordsData?.length);
      console.log("DEBUG - Records with call_start:", recordsData?.filter(r => r.call_start)?.length);
      
      setRecords(recordsData || []);
    } catch (error) {
      console.error('Error fetching call history:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRecords();
    
    // Set up real-time subscription with user_id filter
    const setupSubscription = async () => {
      // Get the current user ID
      const { data: { session } } = await supabase.auth.getSession();
      const userId = session?.user?.id;
      
      if (!userId) {
        console.error('Cannot set up subscription: No authenticated user');
        return;
      }
      
      // First clean up any existing subscription
      if (subscriptionRef.current) {
        supabase.removeChannel(subscriptionRef.current);
      }
      
      // Create new subscription filtered by user_id
      subscriptionRef.current = supabase
        .channel('call_history_changes')
        .on('postgres_changes', 
          {
            event: '*',
            schema: 'public',
            table: 'call_history',
            filter: `user_id=eq.${userId}`
          }, 
          (payload) => {
            console.log('Realtime update received:', payload);
            fetchRecords(); // Refetch records when changes happen
          }
        )
        .subscribe();
    };
    
    setupSubscription();
    
    // Clean up subscription
    return () => {
      if (subscriptionRef.current) {
        supabase.removeChannel(subscriptionRef.current);
      }
    };
  }, [fetchRecords]);
  
  // Helper function to safely check if a date string is valid
  const isValidDate = (dateStr: string | undefined): boolean => {
    if (!dateStr) return false;
    try {
      const date = parseISO(dateStr);
      return !isNaN(date.getTime());
    } catch (e) {
      return false;
    }
  };

  // Filter records for CALL history - improved filtering logic using call_start
  const filteredRecords = records.filter(record => {
    // First check if it's a call record (has call_start) or if we're showing all records
    const isCallRecord = record.call_start !== null && record.call_start !== undefined;
    
    if (!isCallRecord) {
      return false; // Skip records that aren't calls on this page
    }
    
    // Then apply search filter if needed
    if (searchQuery) {
      const searchLower = searchQuery.toLowerCase();
      return (record.patient_name?.toLowerCase().includes(searchLower) || false) ||
             (record.phone_number?.includes(searchQuery) || false);
    }
    
    return true;
  });

  console.log("DEBUG - Filtered records for calls:", filteredRecords.length);

  // Call-specific stats with updated column names
  const totalCalls = filteredRecords.length;
  const completedCalls = filteredRecords.filter(r => r.appointment_status === 'completed').length;
  const missedCalls = filteredRecords.filter(r => r.appointment_status === 'missed').length;
  const todayCalls = filteredRecords.filter(r => {
    if (!r.call_start) return false;
    try {
      return isToday(parseISO(r.call_start));
    } catch (e) {
      console.error("Invalid call_start:", r.call_start);
      return false;
    }
  }).length;

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-2xl font-bold text-white">Call History</h1>
      
      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gray-800 shadow-sm border-gray-700">
          <CardContent className="p-4">
            <p className="text-sm font-medium text-gray-300">Total Calls</p>
            <p className="text-2xl font-bold mt-1 text-white">{totalCalls}</p>
          </CardContent>
        </Card>
        <Card className="bg-gray-800 shadow-sm border-gray-700">
          <CardContent className="p-4">
            <p className="text-sm font-medium text-blue-400 flex items-center"><Phone size={16} className="mr-1" />Today's Calls</p>
            <p className="text-2xl font-bold mt-1 text-white">{todayCalls}</p>
          </CardContent>
        </Card>
        <Card className="bg-gray-800 shadow-sm border-gray-700">
          <CardContent className="p-4">
            <p className="text-sm font-medium text-green-400 flex items-center"><CheckCircle size={16} className="mr-1" />Completed</p>
            <p className="text-2xl font-bold mt-1 text-white">{completedCalls}</p>
          </CardContent>
        </Card>
        <Card className="bg-gray-800 shadow-sm border-gray-700">
          <CardContent className="p-4">
            <p className="text-sm font-medium text-red-400 flex items-center"><XCircle size={16} className="mr-1" />Missed</p>
            <p className="text-2xl font-bold mt-1 text-white">{missedCalls}</p>
          </CardContent>
        </Card>
      </div>
      
      {/* Call History List */}
      <Card className="shadow-md bg-gray-800 border-gray-700">
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <CardTitle className="text-white">Call History</CardTitle>
              <CardDescription className="text-gray-300">
                All calls managed by your AI assistant
              </CardDescription>
            </div>
            <div className="flex gap-2">
              <div className="relative">
                <Search size={18} className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-500" />
                <Input 
                  placeholder="Search calls..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8 w-full bg-gray-700 border-gray-600 text-white"
                />
              </div>
              <Button variant="outline" size="icon" className="border-gray-600 text-gray-300 hover:bg-gray-700">
                <Filter size={18} />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-brand-purple" />
              <span className="ml-2 text-gray-300">Loading...</span>
            </div>
          ) : filteredRecords.length > 0 ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-gray-700">
                    <TableHead className="text-gray-300">Patient</TableHead>
                    <TableHead className="text-gray-300">Date & Time</TableHead>
                    <TableHead className="text-gray-300">Type</TableHead>
                    <TableHead className="text-gray-300">Status</TableHead>
                    <TableHead className="text-right text-gray-300">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRecords.map((record) => {
                    const isCall = !!record.call_start;
                    return (
                      <TableRow key={record.id} className="border-gray-700">
                        <TableCell>
                          <div className="flex flex-col">
                            <div className="flex items-center">
                              <User size={14} className="mr-1 text-gray-400" />
                              <span className="font-medium text-gray-200">{record.patient_name || 'Unknown'}</span>
                            </div>
                            {record.phone_number && (
                              <div className="flex items-center mt-1 text-xs text-gray-400">
                                <Phone size={12} className="mr-1" />
                                {record.phone_number}
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-col">
                            {isCall && record.call_start && isValidDate(record.call_start) && (
                              <span className="flex items-center text-sm text-gray-200">
                                <Phone size={14} className="mr-1 text-gray-400" />
                                {format(parseISO(record.call_start), 'MMM dd, yyyy h:mm a')}
                              </span>
                            )}
                            {record.duration && (
                              <span className="flex items-center text-xs text-gray-400 mt-1">
                                <Clock size={12} className="mr-1" />
                                {record.duration}
                              </span>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          {isCall ? (
                            <Badge className="bg-blue-900/20 text-blue-400 border-blue-700">
                              <Phone size={12} className="mr-1" /> Call
                            </Badge>
                          ) : (
                            <Badge className="bg-gray-900/20 text-gray-400 border-gray-700">
                              Unknown
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          <Badge className={
                            record.appointment_status === "completed"
                              ? "bg-green-900/20 text-green-400 border-green-700"
                              : record.appointment_status === "missed"
                                ? "bg-red-900/20 text-red-400 border-red-700"
                                : "bg-gray-700/50 text-gray-100 border-gray-700"
                          }>
                            {record.appointment_status || 'Unknown'}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Link to={`/app/dashboard/call-history/${record.id}`}>
                            <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white hover:bg-gray-700">
                              Details
                            </Button>
                          </Link>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-8">
              <Phone size={40} className="mx-auto text-gray-600 mb-3" />
              <p className="text-gray-300">No call history found</p>
              <p className="text-sm text-gray-400 mt-1">
                {searchQuery ? 'Try adjusting your search criteria' : 'Calls will appear here as patients interact with your AI assistant'}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default CallHistoryPage;
