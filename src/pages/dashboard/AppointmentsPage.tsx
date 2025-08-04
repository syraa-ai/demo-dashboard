import React, { useState, useEffect, useCallback, useRef } from 'react';
import { supabase, CallHistory, updateCallHistory } from '@/integrations/supabase/client';
import { Calendar, User, Phone, Clock, Loader2, Edit, Check } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { format, isToday, isTomorrow, isPast, parseISO } from 'date-fns';
import { DateTimePicker } from '@/components/DateTimePicker';
import { Button } from '@/components/ui/button';
import { toast } from "@/components/ui/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

// Using CallHistory instead of PatientRecord
type Appointment = CallHistory;

const AppointmentsPage = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [newDateTime, setNewDateTime] = useState<Date | undefined>(undefined);
  const subscriptionRef = useRef<any>(null);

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

  const fetchAppointments = useCallback(async () => {
    try {
      setLoading(true);
      
      // Get the current user ID from the session
      const { data: { session } } = await supabase.auth.getSession();
      const userId = session?.user?.id;
      
      if (!userId) {
        console.error('No authenticated user found');
        return;
      }
      
      // Simplified query to improve loading performance
      // Get all appointments with dates for this user with direct query
      const { data, error } = await supabase
        .from('call_history')
        .select('*')
        .eq('user_id', userId)
        .not('appointment_date', 'is', null)
        .order('appointment_date', { ascending: false }); // Changed to descending

      if (error) {
        console.error('Error fetching appointments:', error);
        return;
      }

      console.log(`Appointments fetched: ${data?.length || 0}`);
      setAppointments(data || []);
    } catch (err) {
      console.error('Unexpected error while fetching appointments:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // Initial fetch
    fetchAppointments();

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
      
      // Create new subscription
      subscriptionRef.current = supabase
        .channel('appointments_changes')
        .on('postgres_changes', 
          {
            event: '*',
            schema: 'public',
            table: 'call_history',
            filter: `user_id=eq.${userId} AND appointment_date.is.not.null`
          }, 
          (payload) => {
            console.log('Appointment realtime update received:', payload);
            fetchAppointments(); // Refetch all appointments when any change happens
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
  }, [fetchAppointments]);

  // Quick stats - with safe date handling
  const totalAppointments = appointments.length;
  const todayAppointments = appointments.filter(app => 
    app.appointment_date && isValidDate(app.appointment_date) && isToday(parseISO(app.appointment_date))
  ).length;
  
  // Fixed calculation for upcoming appointments
  const upcomingAppointments = appointments.filter(app => {
    // Ensure both date and time exist
    if (!app.appointment_date || !app.appointment_time) {
      return false;
    }

    // Combine date and time into a full ISO string (assuming date is YYYY-MM-DD and time is HH:MM:SS)
    // Adjust format if needed based on actual database storage
    const fullTimestampString = `${app.appointment_date}T${app.appointment_time}`;
    
    try {
      const appointmentDateTime = parseISO(fullTimestampString);
      const currentDate = new Date();
      
      // Check if the combined date and time is valid and in the future
      return !isNaN(appointmentDateTime.getTime()) && appointmentDateTime > currentDate;
    } catch (e) {
      // Handle potential parsing errors if the format is unexpected
      console.error(`Error parsing combined timestamp: ${fullTimestampString}`, e);
      return false;
    }
  }).length;
  
  // Handler for opening the reschedule dialog
  const handleRescheduleClick = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    
    // If the appointment has a valid date, set it as the initial date
    if (appointment.appointment_date && isValidDate(appointment.appointment_date)) {
      try {
        const timeString = appointment.appointment_time || "09:00";
        const dateString = appointment.appointment_date;
        const fullTimestampString = `${dateString}T${timeString}`;
        const initialDate = parseISO(fullTimestampString);
        
        if (!isNaN(initialDate.getTime())) {
          setNewDateTime(initialDate);
        } else {
          // If parsing fails, set tomorrow as the default date
          const tomorrow = new Date();
          tomorrow.setDate(tomorrow.getDate() + 1);
          tomorrow.setHours(9, 0, 0, 0);
          setNewDateTime(tomorrow);
        }
      } catch (e) {
        // If any error occurs, set tomorrow as the default date
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        tomorrow.setHours(9, 0, 0, 0);
        setNewDateTime(tomorrow);
      }
    } else {
      // If no valid date, set tomorrow as the default date
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(9, 0, 0, 0);
      setNewDateTime(tomorrow);
    }
    
    setDialogOpen(true);
  };
  
  // Handler for updating the appointment
  const handleUpdateAppointment = async () => {
    if (!selectedAppointment || !newDateTime) {
      return;
    }
    
    try {
      setUpdating(true);
      
      // Format the date and time for Supabase
      const dateString = format(newDateTime, "yyyy-MM-dd");
      const timeString = format(newDateTime, "HH:mm:ss");
      
      // Update the appointment in Supabase
      const result = await updateCallHistory(selectedAppointment.id, {
        appointment_date: dateString,
        appointment_time: timeString,
      });
      
      if (result) {
        toast({
          title: "Appointment Updated",
          description: `The appointment for ${selectedAppointment.patient_name} has been rescheduled. The patient will be notified via call and WhatsApp.`,
          duration: 5000,
        });

        try {
          const baseUrl = 'https://birth.thinkloop.in/webhook/modify';
          
          const postData = {
            ...selectedAppointment,
            new_appointment_date: dateString,
            new_appointment_time: timeString,
          };

          const response = await fetch(baseUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(postData),
          });

          if (!response.ok) {
            console.error('Webhook call failed:', response.statusText);
            toast({
              title: "Webhook Error",
              description: "The appointment was updated, but the webhook notification failed.",
              variant: "destructive",
            });
          }
        } catch (webhookError) {
          console.error("Error sending webhook:", webhookError);
          toast({
            title: "Webhook Error",
            description: "The appointment was updated, but the webhook notification failed.",
            variant: "destructive",
          });
        }
        
        // Close the dialog
        setDialogOpen(false);
        setSelectedAppointment(null);
        setNewDateTime(undefined);
        
        // This will trigger the real-time subscription to reload the data
        // But we can also update the local state for immediate feedback
        setAppointments(prevAppointments => 
          prevAppointments.map(app => 
            app.id === selectedAppointment.id 
              ? { ...app, appointment_date: dateString, appointment_time: timeString }
              : app
          )
        );
      }
    } catch (error) {
      console.error("Error updating appointment:", error);
      toast({
        title: "Update Failed",
        description: "There was an error updating the appointment. Please try again.",
        variant: "destructive",
        duration: 5000,
      });
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-white mb-6">Appointments</h1>
      {/* Quick Overview Cards - Removed Completed/Missed card */}
      <div className="grid gap-4 grid-cols-1 md:grid-cols-3 mb-6">
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="py-4">
            <p className="text-gray-300 mb-1">Total Appointments</p>
            <h3 className="text-3xl font-bold text-white">{totalAppointments}</h3>
          </CardContent>
        </Card>
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="py-4">
            <p className="text-gray-300 mb-1">Today's Appointments</p>
            {/* <Badge className="bg-blue-800/30 text-blue-400 mb-1">
              <Calendar size={14} className="mr-1" /> Today
            </Badge> */}
            <h3 className="text-3xl font-bold text-white">{todayAppointments}</h3>
          </CardContent>
        </Card>
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="py-4">
            <p className="text-gray-300 mb-1">Upcoming Appointments</p>
            {/* <Badge className="bg-purple-800/30 text-purple-400 mb-1">
              <Calendar size={14} className="mr-1" /> Upcoming
            </Badge> */}
            <h3 className="text-3xl font-bold text-white">{upcomingAppointments}</h3>
          </CardContent>
        </Card>
      </div>

      {/* Table */}
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-white">Appointment List</CardTitle>
          <CardDescription className="text-gray-300">
            All appointments from patient calls
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-brand-purple mr-2" />
              <span className="text-gray-300">Loading appointments...</span>
            </div>
          ) : appointments.length === 0 ? (
            <div className="text-center py-6">
              <Calendar size={40} className="mx-auto text-gray-600 mb-3" />
              <p className="text-gray-300">No appointments found</p>
              <p className="text-sm text-gray-400 mt-1">
                Appointments will appear here once patients schedule them
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-700">
                    {/* Reordered columns */}
                    <th className="p-2 text-gray-300 font-semibold">Appointment Date & Time</th>
                    <th className="p-2 text-gray-300 font-semibold">Patient Name</th>
                    <th className="p-2 text-gray-300 font-semibold">Age</th>
                    <th className="p-2 text-gray-300 font-semibold">Reason</th>
                    <th className="p-2 text-gray-300 font-semibold">Phone Number</th>
                    <th className="p-2 text-gray-300 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map(appt => (
                    <tr key={appt.id} className="border-t border-slate-700 hover:bg-gray-700/30 transition">
                      {/* Reordered columns */}
                      <td className="p-2 text-gray-200">
                        {appt.appointment_date && isValidDate(appt.appointment_date) && (
                          <span>
                            {format(parseISO(appt.appointment_date), 'MMM dd, yyyy')}
                          </span>
                        )}
                        {appt.appointment_time && (
                          <span className="ml-2">{appt.appointment_time}</span>
                        )}
                      </td>
                      <td className="p-2 text-white font-semibold">{appt.patient_name}</td>
                      <td className="p-2 text-gray-200">{appt.age ?? "-"}</td>
                      <td className="p-2 text-gray-200">{appt.appointment_reason}</td>
                      <td className="p-2 text-gray-200">{appt.phone_number}</td>
                      <td className="p-2">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="border-blue-500/50 hover:bg-blue-500/20 text-blue-300"
                          onClick={() => handleRescheduleClick(appt)}
                        >
                          <Edit className="h-4 w-4 mr-1" />
                          Modify
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
      
      {/* Appointment Reschedule Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-gray-800 border-gray-700 text-white max-w-md">
          <DialogHeader>
            <DialogTitle className="text-white">Reschedule Appointment</DialogTitle>
            <DialogDescription asChild>
              <div className="text-gray-300"> {/* Added div wrapper and moved className here */}
                {selectedAppointment && (
                  <div className="my-2">
                    <p className="mt-2">
                      <span className="font-medium">Patient:</span> {selectedAppointment.patient_name}
                    </p>
                    <p className="mt-1">
                      <span className="font-medium">Current date:</span>{" "}
                      {selectedAppointment.appointment_date && isValidDate(selectedAppointment.appointment_date)
                        ? format(parseISO(selectedAppointment.appointment_date), "MMM dd, yyyy")
                        : "Not scheduled"}
                      {selectedAppointment.appointment_time && (
                        <span className="ml-1">{selectedAppointment.appointment_time}</span>
                      )}
                    </p>
                    <p className="mt-1">
                      <span className="font-medium">Reason:</span> {selectedAppointment.appointment_reason}
                    </p>
                  </div>
                )}
                <p className="mt-4 text-sm">
                  Select a new date and time for this appointment. The patient will be notified via call and WhatsApp.
                </p>
              </div>
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-4">
            <DateTimePicker
              date={newDateTime}
              setDate={setNewDateTime}
              className="text-white"
            />
          </div>
          
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setDialogOpen(false);
                setSelectedAppointment(null);
                setNewDateTime(undefined);
              }}
              className="border-gray-600 text-gray-300 hover:bg-gray-700"
            >
              Cancel
            </Button>
            <Button 
              onClick={handleUpdateAppointment}
              disabled={updating || !newDateTime}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              {updating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Updating...
                </>
              ) : (
                <>
                  <Check className="mr-2 h-4 w-4" />
                  Update Appointment
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AppointmentsPage;
