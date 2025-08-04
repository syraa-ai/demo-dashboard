import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { format, parseISO } from 'date-fns';
import { Phone, Calendar, Clock, CheckCircle, XCircle, ArrowLeft, FileText, User, Copy, Printer, PlayCircle, Info, MessageSquare, AlertCircle, FileSpreadsheet } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Avatar } from "@/components/ui/avatar";

export interface CallDetail {
  id: string;
  start_date: string;
  end_date?: string;
  duration: string;
  status: string;
  name?: string;
  patient_name?: string; // Added patient_name field
  phone_number?: string;
  recording_url?: string;
  clinic_id?: string;
  doctor_id?: string;
  call_summary?: string;
  call_status?: string; // Added call_status field
  appointment_status?: string; // Added appointment_status field
  transcription?: string;
  patient_concerns?: string[];
  key_points?: string[];
  next_steps?: string[];
  appointment?: {
    id: string;
    patient_name: string;
    appointment_date?: string;
    appointment_time?: string;
    reason?: string;
    status?: string;
  };
}

interface CallDetailCardProps {
  call: CallDetail;
}

const CallDetailCard = ({ call }: CallDetailCardProps) => {
  const [activeTab, setActiveTab] = useState("summary");
  
  const handlePrint = () => {
    window.print();
  };
  
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // You could add a toast notification here
  };

  // Use call_status if available, otherwise fallback to status
  const displayStatus = call.call_status || call.status;

  return (
    <Card className="shadow-md bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 print:shadow-none">
      <CardHeader className="pb-3 print:pb-1">
        <div className="flex items-center justify-between print:hidden">
          <Link to="/dashboard/call-history">
            <Button variant="ghost" size="sm" className="flex items-center text-gray-600 dark:text-gray-300">
              <ArrowLeft size={16} className="mr-1" />
              Back to Call History
            </Button>
          </Link>
          
          {displayStatus === 'completed' || displayStatus === 'answered' ? (
            <Badge variant="outline" className="bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400">
              <CheckCircle size={14} className="mr-1" /> Completed Call
            </Badge>
          ) : displayStatus === 'missed' ? (
            <Badge variant="outline" className="bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400">
              <XCircle size={14} className="mr-1" /> Missed Call
            </Badge>
          ) : (
            <Badge variant="outline" className="bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400">
              <Phone size={14} className="mr-1" /> {displayStatus}
            </Badge>
          )}
        </div>
        
        <div className="flex justify-between items-start mt-2">
          <div>
            <CardTitle className="text-2xl font-semibold flex items-center text-gray-900 dark:text-white">
              <User size={20} className="mr-2 text-brand-purple" />
              {/* Prioritize patient_name, then fallback to name, then 'Unknown Patient' */}
              {call.patient_name || call.name || 'Unknown Patient'}
            </CardTitle>
            <CardDescription className="text-gray-500 dark:text-gray-400 mt-1">
              {call.phone_number && (
                <span className="flex items-center">
                  <Phone size={14} className="mr-1" /> {call.phone_number}
                </span>
              )}
              <span className="flex items-center mt-1">
                <Calendar size={14} className="mr-1" /> 
                {format(new Date(call.start_date), 'MMMM d, yyyy • h:mm a')}
              </span>
            </CardDescription>
          </div>
          
          <div className="flex space-x-2 print:hidden">
            <Button variant="outline" size="sm" onClick={handlePrint}>
              <Printer size={14} className="mr-1" /> Print
            </Button>
            {call.recording_url && (
              <Button variant="outline" size="sm">
                <PlayCircle size={14} className="mr-1" /> Play Recording
              </Button>
            )}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <Tabs defaultValue="summary" className="print:hidden" value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid grid-cols-4 mb-6">
            <TabsTrigger value="summary">
              <FileText size={16} className="mr-1" /> Summary
            </TabsTrigger>
            <TabsTrigger value="details">
              <Info size={16} className="mr-1" /> Call Details
            </TabsTrigger>
            <TabsTrigger value="appointment" disabled={!call.appointment}>
              <Calendar size={16} className="mr-1" /> Appointment
            </TabsTrigger>
            <TabsTrigger value="recording" disabled={!call.recording_url}>
              <PlayCircle size={16} className="mr-1" /> Recording
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="summary" className="space-y-4">
            {call.call_summary ? (
              <div className="bg-gray-50 dark:bg-gray-700/50 p-6 rounded-lg border border-gray-100 dark:border-gray-600">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold text-xl text-gray-900 dark:text-white flex items-center">
                    <MessageSquare size={20} className="mr-2 text-brand-purple" /> Call Summary
                  </h3>
                  <Button variant="ghost" size="sm" onClick={() => copyToClipboard(call.call_summary || '')}>
                    <Copy size={14} className="mr-1" /> Copy
                  </Button>
                </div>
                <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed">
                  {call.call_summary}
                </p>
              </div>
            ) : (
              <div className="bg-gray-50 dark:bg-gray-700/50 p-6 rounded-lg text-center">
                <AlertCircle size={24} className="mx-auto mb-2 text-gray-400" />
                <p className="text-gray-500 dark:text-gray-400">No call summary available</p>
              </div>
            )}
            
            <div className="grid md:grid-cols-3 gap-4 mt-6">
              <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-md">
                <h3 className="font-medium text-gray-900 dark:text-white mb-3 flex items-center">
                  <AlertCircle size={16} className="mr-2 text-orange-500" /> 
                  Patient Concerns
                </h3>
                {call.patient_concerns && call.patient_concerns.length > 0 ? (
                  <ul className="space-y-2">
                    {call.patient_concerns.map((concern, idx) => (
                      <li key={idx} className="text-gray-700 dark:text-gray-300 flex items-start">
                        <span className="inline-block w-4 h-4 bg-orange-500 rounded-full mt-1 mr-2 flex-shrink-0"></span>
                        <span>{concern}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-gray-500 dark:text-gray-400 text-sm">No patient concerns recorded</p>
                )}
              </div>
              
              <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-md">
                <h3 className="font-medium text-gray-900 dark:text-white mb-3 flex items-center">
                  <FileText size={16} className="mr-2 text-blue-500" /> 
                  Key Points
                </h3>
                {call.key_points && call.key_points.length > 0 ? (
                  <ul className="space-y-2">
                    {call.key_points.map((point, idx) => (
                      <li key={idx} className="text-gray-700 dark:text-gray-300 flex items-start">
                        <span className="inline-block w-4 h-4 bg-blue-500 rounded-full mt-1 mr-2 flex-shrink-0"></span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-gray-500 dark:text-gray-400 text-sm">No key points recorded</p>
                )}
              </div>
              
              <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-md">
                <h3 className="font-medium text-gray-900 dark:text-white mb-3 flex items-center">
                  <CheckCircle size={16} className="mr-2 text-green-500" /> 
                  Next Steps
                </h3>
                {call.next_steps && call.next_steps.length > 0 ? (
                  <ul className="space-y-2">
                    {call.next_steps.map((step, idx) => (
                      <li key={idx} className="text-gray-700 dark:text-gray-300 flex items-start">
                        <span className="inline-block w-4 h-4 bg-green-500 rounded-full mt-1 mr-2 flex-shrink-0"></span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-gray-500 dark:text-gray-400 text-sm">No next steps recorded</p>
                )}
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="details" className="space-y-5">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-md">
                <div className="flex items-center mb-3">
                  <User size={18} className="text-gray-500 dark:text-gray-400 mr-2" />
                  <h3 className="font-medium text-gray-900 dark:text-white">Caller Information</h3>
                </div>
                <p className="text-gray-700 dark:text-gray-300">{call.patient_name || call.name || 'Unknown Patient'}</p>
                {call.phone_number && (
                  <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{call.phone_number}</p>
                )}
              </div>
              
              <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-md">
                <div className="flex items-center mb-3">
                  <Calendar size={18} className="text-gray-500 dark:text-gray-400 mr-2" />
                  <h3 className="font-medium text-gray-900 dark:text-white">Date & Time</h3>
                </div>
                <p className="text-gray-700 dark:text-gray-300">{format(new Date(call.start_date), 'MMMM d, yyyy')}</p>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                  {format(new Date(call.start_date), 'h:mm a')}
                  {call.end_date && ` - ${format(new Date(call.end_date), 'h:mm a')}`}
                </p>
              </div>
              
              <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-md">
                <div className="flex items-center mb-3">
                  <Clock size={18} className="text-gray-500 dark:text-gray-400 mr-2" />
                  <h3 className="font-medium text-gray-900 dark:text-white">Call Duration</h3>
                </div>
                <p className="text-gray-700 dark:text-gray-300">{call.duration}</p>
              </div>
              
              <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-md">
                <div className="flex items-center mb-3">
                  <Phone size={18} className="text-gray-500 dark:text-gray-400 mr-2" />
                  <h3 className="font-medium text-gray-900 dark:text-white">Call Status</h3>
                </div>
                <div>
                  {displayStatus === 'completed' || displayStatus === 'answered' ? (
                    <Badge variant="outline" className="bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400">
                      <CheckCircle size={14} className="mr-1" /> Completed
                    </Badge>
                  ) : displayStatus === 'missed' ? (
                    <Badge variant="outline" className="bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400">
                      <XCircle size={14} className="mr-1" /> Missed
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400">
                      <Phone size={14} className="mr-1" /> {displayStatus}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
            
            {/* Enhanced Call Summary Section in Details Tab */}
            <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-md mt-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium text-gray-900 dark:text-white flex items-center">
                  <MessageSquare size={18} className="mr-2 text-brand-purple" /> Call Summary
                </h3>
              </div>
              <div className="p-3 bg-white dark:bg-gray-800 rounded border border-gray-100 dark:border-gray-700">
                {call.call_summary ? (
                  <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line">{call.call_summary}</p>
                ) : (
                  <p className="text-gray-500 dark:text-gray-400 italic">No call summary available</p>
                )}
              </div>
            </div>
            
            {call.transcription && (
              <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-md mt-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-medium text-gray-900 dark:text-white flex items-center">
                    <FileSpreadsheet size={18} className="mr-2" /> Call Transcription
                  </h3>
                  <Button variant="ghost" size="sm" onClick={() => copyToClipboard(call.transcription || '')}>
                    <Copy size={14} className="mr-1" /> Copy
                  </Button>
                </div>
                <div className="max-h-64 overflow-y-auto p-3 bg-white dark:bg-gray-800 rounded border border-gray-100 dark:border-gray-700">
                  <p className="text-gray-700 dark:text-gray-300 text-sm whitespace-pre-line">{call.transcription}</p>
                </div>
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="appointment">
            {call.appointment && (
              <div className="bg-gray-50 dark:bg-gray-700/50 p-6 rounded-lg border border-gray-100 dark:border-gray-600">
                <h3 className="font-semibold text-xl text-gray-900 dark:text-white flex items-center mb-4">
                  <Calendar size={20} className="mr-2 text-brand-purple" /> Appointment Details
                </h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Patient Name</h4>
                    <p className="text-gray-900 dark:text-white text-lg font-medium">
                      {call.appointment.patient_name || call.patient_name || 'Unknown Patient'}
                    </p>
                  </div>
                  
                  {call.appointment_status && (
                    <div>
                      <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Appointment Status</h4>
                      <Badge className={
                        call.appointment_status === 'completed' ? 'bg-green-100 text-green-800' :
                        call.appointment_status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
                        call.appointment_status === 'scheduled' ? 'bg-purple-100 text-purple-800' :
                        call.appointment_status === 'cancelled' ? 'bg-red-100 text-red-800' : 
                        'bg-gray-100 text-gray-800'
                      }>
                        {call.appointment_status.charAt(0).toUpperCase() + call.appointment_status.slice(1)}
                      </Badge>
                    </div>
                  )}
                  
                  {call.appointment.appointment_date && (
                    <div>
                      <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Appointment Date & Time</h4>
                      <p className="text-gray-900 dark:text-white">
                        {format(new Date(call.appointment.appointment_date), 'MMMM d, yyyy')}
                        {call.appointment.appointment_time && ` at ${call.appointment.appointment_time}`}
                      </p>
                    </div>
                  )}
                  
                  {call.appointment.reason && (
                    <div className="md:col-span-2">
                      <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Appointment Reason</h4>
                      <p className="text-gray-700 dark:text-gray-300">{call.appointment.reason}</p>
                    </div>
                  )}
                </div>
                
                <div className="mt-6">
                  <Link to={`/app/dashboard/appointments/${call.appointment.id}`}>
                    <Button size="sm" className="gradient-button">
                      <Calendar size={16} className="mr-1" /> View Complete Appointment Details
                    </Button>
                  </Link>
                </div>
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="recording">
            {call.recording_url && (
              <div className="bg-gray-50 dark:bg-gray-700/50 p-6 rounded-lg border border-gray-100 dark:border-gray-600">
                <h3 className="font-semibold text-xl text-gray-900 dark:text-white flex items-center mb-4">
                  <PlayCircle size={20} className="mr-2 text-brand-purple" /> Call Recording
                </h3>
                
                <div className="flex flex-col items-center">
                  <audio controls className="w-full mb-4" src={call.recording_url}>
                    Your browser does not support the audio element.
                  </audio>
                  
                  <Button variant="outline" size="sm">
                    <FileText size={14} className="mr-1" /> Download Recording
                  </Button>
                </div>
              </div>
            )}
          </TabsContent>
        </Tabs>
        
        {/* Print view - only visible when printing */}
        <div className="hidden print:block space-y-6">
          <div className="border-b pb-4 mb-4">
            <h2 className="font-bold text-2xl mb-2">Call Summary</h2>
            {call.call_summary ? (
              <p className="whitespace-pre-wrap">{call.call_summary}</p>
            ) : (
              <p className="italic text-gray-500">No call summary available</p>
            )}
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <h3 className="font-semibold mb-2">Call Details</h3>
              <dl className="space-y-2">
                <div className="grid grid-cols-2">
                  <dt className="text-gray-600">Caller:</dt>
                  <dd>{call.patient_name || call.name || 'Unknown'}</dd>
                </div>
                {call.phone_number && (
                  <div className="grid grid-cols-2">
                    <dt className="text-gray-600">Phone Number:</dt>
                    <dd>{call.phone_number}</dd>
                  </div>
                )}
                <div className="grid grid-cols-2">
                  <dt className="text-gray-600">Date:</dt>
                  <dd>{format(new Date(call.start_date), 'MMMM d, yyyy')}</dd>
                </div>
                <div className="grid grid-cols-2">
                  <dt className="text-gray-600">Time:</dt>
                  <dd>{format(new Date(call.start_date), 'h:mm a')}</dd>
                </div>
                <div className="grid grid-cols-2">
                  <dt className="text-gray-600">Duration:</dt>
                  <dd>{call.duration}</dd>
                </div>
                <div className="grid grid-cols-2">
                  <dt className="text-gray-600">Status:</dt>
                  <dd className={`${
                    displayStatus === 'completed' || displayStatus === 'answered' 
                      ? 'text-green-700' 
                      : displayStatus === 'missed' 
                      ? 'text-red-700' 
                      : 'text-blue-700'
                  }`}>
                    {displayStatus.charAt(0).toUpperCase() + displayStatus.slice(1)}
                  </dd>
                </div>
              </dl>
            </div>
            
            {call.appointment && (
              <div>
                <h3 className="font-semibold mb-2">Appointment Information</h3>
                <dl className="space-y-2">
                  <div className="grid grid-cols-2">
                    <dt className="text-gray-600">Patient Name:</dt>
                    <dd>{call.appointment.patient_name || call.patient_name || 'Unknown'}</dd>
                  </div>
                  {call.appointment_status && (
                    <div className="grid grid-cols-2">
                      <dt className="text-gray-600">Status:</dt>
                      <dd>{call.appointment_status.charAt(0).toUpperCase() + call.appointment_status.slice(1)}</dd>
                    </div>
                  )}
                  {call.appointment.appointment_date && (
                    <div className="grid grid-cols-2">
                      <dt className="text-gray-600">Appointment Date:</dt>
                      <dd>{format(new Date(call.appointment.appointment_date), 'MMMM d, yyyy')}</dd>
                    </div>
                  )}
                  {call.appointment.appointment_time && (
                    <div className="grid grid-cols-2">
                      <dt className="text-gray-600">Appointment Time:</dt>
                      <dd>{call.appointment.appointment_time}</dd>
                    </div>
                  )}
                  {call.appointment.reason && (
                    <div className="grid grid-cols-2">
                      <dt className="text-gray-600">Reason:</dt>
                      <dd>{call.appointment.reason}</dd>
                    </div>
                  )}
                </dl>
              </div>
            )}
          </div>
          
          <div className="space-y-4">
            {call.patient_concerns && call.patient_concerns.length > 0 && (
              <div>
                <h3 className="font-semibold mb-2">Patient Concerns</h3>
                <ul className="list-disc pl-5 space-y-1">
                  {call.patient_concerns.map((concern, idx) => (
                    <li key={idx}>{concern}</li>
                  ))}
                </ul>
              </div>
            )}
            
            {call.key_points && call.key_points.length > 0 && (
              <div>
                <h3 className="font-semibold mb-2">Key Points</h3>
                <ul className="list-disc pl-5 space-y-1">
                  {call.key_points.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
              </div>
            )}
            
            {call.next_steps && call.next_steps.length > 0 && (
              <div>
                <h3 className="font-semibold mb-2">Next Steps</h3>
                <ul className="list-disc pl-5 space-y-1">
                  {call.next_steps.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          
          <div className="text-xs text-gray-500 mt-8 pt-4 border-t">
            <p>Generated from Syraa AI on {format(new Date(), 'MMMM d, yyyy h:mm a')}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CallDetailCard;
