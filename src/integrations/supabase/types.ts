export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      patient_records: {
        Row: {
          age: number | null
          amount_paid: number | null
          appointment_date: string | null
          appointment_reason: string | null
          appointment_time: string | null
          assigned_doctor: string | null
          call_end_date: string | null
          call_start_date: string | null
          clinic_id: string | null
          created_at: string
          doctor_id: string | null
          duration: string | null
          id: string
          patient_name: string | null
          phone_number: string | null
          recording_url: string | null
          status: string | null
          summary: string | null
          user_id: string
        }
        Insert: {
          age?: number | null
          amount_paid?: number | null
          appointment_date?: string | null
          appointment_reason?: string | null
          appointment_time?: string | null
          assigned_doctor?: string | null
          call_end_date?: string | null
          call_start_date?: string | null
          clinic_id?: string | null
          created_at?: string
          doctor_id?: string | null
          duration?: string | null
          id?: string
          patient_name?: string | null
          phone_number?: string | null
          recording_url?: string | null
          status?: string | null
          summary?: string | null
          user_id: string
        }
        Update: {
          age?: number | null
          amount_paid?: number | null
          appointment_date?: string | null
          appointment_reason?: string | null
          appointment_time?: string | null
          assigned_doctor?: string | null
          call_end_date?: string | null
          call_start_date?: string | null
          clinic_id?: string | null
          created_at?: string
          doctor_id?: string | null
          duration?: string | null
          id?: string
          patient_name?: string | null
          phone_number?: string | null
          recording_url?: string | null
          status?: string | null
          summary?: string | null
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          address: string | null
          ai_name: string | null
          business_name: string | null
          created_at: string
          doctor_id: string | null
          email: string | null
          id: string
          landline_number: string | null
          mobile_number: string | null
          number_of_doctors: number | null
          onboarding_complete: boolean | null
          payment_status: string | null
          plan_type: string | null
          updated_at: string
          voice_preference: string | null
          website_url: string | null
        }
        Insert: {
          address?: string | null
          ai_name?: string | null
          business_name?: string | null
          created_at?: string
          doctor_id?: string | null
          email?: string | null
          id: string
          landline_number?: string | null
          mobile_number?: string | null
          number_of_doctors?: number | null
          onboarding_complete?: boolean | null
          payment_status?: string | null
          plan_type?: string | null
          updated_at?: string
          voice_preference?: string | null
          website_url?: string | null
        }
        Update: {
          address?: string | null
          ai_name?: string | null
          business_name?: string | null
          created_at?: string
          doctor_id?: string | null
          email?: string | null
          id?: string
          landline_number?: string | null
          mobile_number?: string | null
          number_of_doctors?: number | null
          onboarding_complete?: boolean | null
          payment_status?: string | null
          plan_type?: string | null
          updated_at?: string
          voice_preference?: string | null
          website_url?: string | null
        }
        Relationships: []
      }
      user_credits: {
        Row: {
          credits_remaining: number
          credits_used: number
          id: string
          last_updated: string
          user_id: string
        }
        Insert: {
          credits_remaining?: number
          credits_used?: number
          id?: string
          last_updated?: string
          user_id: string
        }
        Update: {
          credits_remaining?: number
          credits_used?: number
          id?: string
          last_updated?: string
          user_id?: string
        }
        Relationships: []
      }
      voice_preferences: {
        Row: {
          created_at: string
          id: string
          speech_rate: number
          updated_at: string
          user_id: string
          voice_accent: string | null
          voice_gender: string
          voice_name: string
        }
        Insert: {
          created_at?: string
          id?: string
          speech_rate?: number
          updated_at?: string
          user_id: string
          voice_accent?: string | null
          voice_gender?: string
          voice_name?: string
        }
        Update: {
          created_at?: string
          id?: string
          speech_rate?: number
          updated_at?: string
          user_id?: string
          voice_accent?: string | null
          voice_gender?: string
          voice_name?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DefaultSchema = Database[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof Database },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof Database },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof Database }
  ? Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
