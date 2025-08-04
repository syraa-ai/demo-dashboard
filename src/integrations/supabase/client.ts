import { createClient } from '@supabase/supabase-js';

// Create a single supabase client for interacting with your database
export const supabase = createClient(
  'https://haponvatucrovkijkywx.supabase.co', // Use actual Supabase project URL
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhhcG9udmF0dWNyb3ZraWpreXd4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDQ3ODY4NzIsImV4cCI6MjA2MDM2Mjg3Mn0.S2bU6Xhel08hY5JRdc4q2StZlZ-pK_Ju1OiU-lk0otg',
  {
    auth: {
      storage: localStorage,
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: false,
      flowType: 'pkce'
    }
  }
);

// Enhanced Profile type with integrated voice preferences and credits
export interface Profile {
  id: string;
  business_name?: string;
  mobile_number?: string;
  landline_number?: string;
  website_url?: string;
  address?: string;
  doctor_id?: string;
  number_of_doctors?: number;
  plan_type?: string;
  payment_status?: string;
  created_at?: string;
  ai_name?: string;
  email?: string;
  onboarding_complete?: boolean;
  updated_at?: string;
  
  // Voice preference fields (integrated)
  voice_name?: string;
  voice_gender?: string;
  speech_rate?: number;
  voice_accent?: string;
  
  // Credits fields (integrated)
  // credits_remaining?: number;
  // credits_used?: number;
  // credits_last_updated?: string;
}

// Renamed from PatientRecord to CallHistory
export interface CallHistory {
  id: string;
  user_id: string;
  phone_number?: string;
  patient_name?: string;
  age?: number;
  appointment_reason?: string;
  appointment_date?: string;
  appointment_time?: string;
  assigned_doctor?: string;
  call_start?: string;
  call_end?: string;
  duration?: string;
  recording_url?: string;
  summary?: string;
  clinic_id?: string;
  doctor_id?: string;
  appointment_status?: 'scheduled' | 'confirmed' | 'completed' | 'cancelled' | 'missed'; // Renamed from status
  amount_paid?: number;
  created_at?: string;
  call_id?: string;
  call_status?: string;
}

// For backwards compatibility
export type PatientRecord = CallHistory;

// Helper functions for CRUD operations
export const getProfileById = async (userId: string): Promise<Profile | null> => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();
  
  if (error) {
    console.error('Error fetching profile:', error);
    return null;
  }
  
  return data;
};

export const updateProfile = async (userId: string, updates: Partial<Profile>): Promise<Profile | null> => {
  // If updating credits, set last updated timestamp
  // if (updates.credits_remaining !== undefined || updates.credits_used !== undefined) {
  //   updates.credits_last_updated = new Date().toISOString();
  // }
  
  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', userId)
    .select()
    .single();
  
  if (error) {
    console.error('Error updating profile:', error);
    return null;
  }
  
  return data;
};

// Updated functions to use call_history table instead of patient_records
export const getCallHistory = async (userId: string, limit: number = 50): Promise<CallHistory[]> => {
  const { data, error } = await supabase
    .from('call_history')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(limit);
  
  if (error) {
    console.error('Error fetching call history:', error);
    return [];
  }
  
  return data || [];
};

// For backwards compatibility
export const getPatientRecords = getCallHistory;

export const getCallHistoryById = async (recordId: string): Promise<CallHistory | null> => {
  const { data, error } = await supabase
    .from('call_history')
    .select('*')
    .eq('id', recordId)
    .single();
  
  if (error) {
    console.error('Error fetching call history record:', error);
    return null;
  }
  
  return data;
};

// For backwards compatibility
export const getPatientRecordById = getCallHistoryById;

export const createCallHistory = async (record: Omit<CallHistory, 'id' | 'created_at'>): Promise<CallHistory | null> => {
  const { data, error } = await supabase
    .from('call_history')
    .insert([record])
    .select()
    .single();
  
  if (error) {
    console.error('Error creating call history record:', error);
    return null;
  }
  
  return data;
};

// For backwards compatibility
export const createPatientRecord = createCallHistory;

export const updateCallHistory = async (recordId: string, updates: Partial<CallHistory>): Promise<CallHistory | null> => {
  const { data, error } = await supabase
    .from('call_history')
    .update(updates)
    .eq('id', recordId)
    .select()
    .single();
  
  if (error) {
    console.error('Error updating call history record:', error);
    return null;
  }
  
  return data;
};

// For backwards compatibility
export const updatePatientRecord = updateCallHistory;

export const deleteCallHistory = async (recordId: string): Promise<boolean> => {
  const { error } = await supabase
    .from('call_history')
    .delete()
    .eq('id', recordId);
  
  if (error) {
    console.error('Error deleting call history record:', error);
    return false;
  }
  
  return true;
};

// For backwards compatibility
export const deletePatientRecord = deleteCallHistory;

// Helper functions for voice preferences and credits (now integrated into profile)

// Get voice preferences from profile
export const getVoicePreferences = async (userId: string): Promise<Profile | null> => {
  return getProfileById(userId);
};

// Save voice preferences to profile
export const saveVoicePreferences = async (userId: string, preferences: {
  voice_name?: string;
  voice_gender?: string;
  speech_rate?: number;
  voice_accent?: string;
}): Promise<Profile | null> => {
  return updateProfile(userId, preferences);
};

// Get user credits from profile
// export const getUserCredits = async (userId: string): Promise<{
//   credits_remaining: number;
//   credits_used: number;
//   credits_last_updated?: string;
// } | null> => {
//   const profile = await getProfileById(userId);
//   if (!profile) return null;
  
//   return {
//     credits_remaining: profile.credits_remaining || 0,
//     credits_used: profile.credits_used || 0,
//     credits_last_updated: profile.credits_last_updated
//   };
// };

// // Update user credits in profile
// export const updateUserCredits = async (
//   userId: string, 
//   updates: {
//     credits_remaining?: number;
//     credits_used?: number;
//   }
// ): Promise<Profile | null> => {
//   const profile = await getProfileById(userId);
//   if (!profile) {
//     console.error('Cannot update credits: profile not found');
//     return null;
//   }
  
//   // Set default values for new profiles
//   const creditsRemaining = updates.credits_remaining !== undefined ? 
//     updates.credits_remaining : (profile.credits_remaining || 10);
    
//   const creditsUsed = updates.credits_used !== undefined ? 
//     updates.credits_used : (profile.credits_used || 0);
  
//   return updateProfile(userId, {
//     credits_remaining: creditsRemaining,
//     credits_used: creditsUsed
//   });
// };
