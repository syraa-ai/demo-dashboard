# Syraa AI Dashboard

A healthcare dashboard application for medical professionals powered by AI voice technology for patient call management, appointment scheduling, and patient record organization.

## Table of Contents
- [Overview](#overview)
- [Architecture](#architecture)
- [Data Flow](#data-flow)
- [Core Features](#core-features)
  - [Dashboard](#dashboard)
  - [Call History Management](#call-history-management)
  - [Appointment Scheduling](#appointment-scheduling)
  - [Patient Records](#patient-records)
  - [AI Voice Assistant](#ai-voice-assistant)
- [Component Structure](#component-structure)
- [Authentication System](#authentication-system)
- [Getting Started](#getting-started)
- [Development](#development)

## Overview

Syraa AI Dashboard is a comprehensive healthcare management system designed to streamline patient interactions using AI voice technology. The application provides medical professionals with tools for:

- Managing patient calls with AI voice assistant
- Tracking appointment schedules and statuses
- Organizing patient records with conversation summaries
- Analyzing call data with visualization tools
- Configuring AI voice preferences and response templates

## Architecture

The application is built using the following technology stack:

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with shadcn/ui components
- **Routing**: React Router v6
- **Backend**: Supabase (Authentication and Database)
- **Form Handling**: React Hook Form with Zod validation
- **UI Components**: Radix UI primitives with shadcn/ui
- **Data Visualization**: Recharts

The architecture follows a component-based approach with:
- Direct login flow (application opens to login screen)
- Protected dashboard routes requiring authentication
- Real-time data updates via Supabase subscriptions
- Responsive design for desktop and mobile experiences


## Data Flow

Data flows through the application following these patterns:

1. **Authentication**:
   - Users authenticate via Supabase auth
   - Sessions persisted in localStorage
   - Protected routes verified against auth state

2. **Data Fetching**:
   - Initial data loaded on component mount
   - Real-time subscriptions update UI when data changes
   - All queries filtered by authenticated user ID

3. **Real-time Updates**:
   - Components subscribe to Supabase channels
   - Database changes trigger UI refreshes
   - User-specific filtering for security

4. **User Interactions**:
   - Form submissions update Supabase tables
   - Status changes reflected immediately with optimistic UI updates
   - Data presentation transformed for UX with appropriate formatting

## Core Features

### Dashboard

The dashboard provides an overview of key metrics and recent activities:

- **Statistics**: Total records, today's calls, appointment counts
- **Charts**: Call volume, appointment distribution
- **Recent Activity**: Latest patient interactions
- **Quick Access**: Links to detailed record views

### Call History Management

Call management features include:

- View complete call history with patient information
- Filter calls by date, status, or patient name
- Access detailed call information including:
  - Call duration and timestamps
  - Patient concerns and symptoms
  - AI-generated call summaries
  - Next steps and follow-up items
- Listen to recorded calls
- Link patient calls to appointment records

### Appointment Scheduling

Appointment features include:

- View upcoming appointments in descending date order
- Track appointment status (scheduled, completed, no-show)
- Filter appointments by date range or patient name
- Access detailed appointment information:
  - Patient demographics
  - Appointment reason
  - Scheduled time and duration
  - Pre-appointment notes
- Statistics for total, today's, and upcoming appointments

### Patient Records

Patient record management includes:

- Comprehensive patient information storage
- Medical history access with previous interactions
- Call and appointment history by patient
- Record printing functionality
- Searchable patient database

### AI Voice Assistant

The AI voice assistant offers:

- Customizable voice settings (accent, speed, gender)
- Personality trait configuration (professional, empathetic, efficient)
- Response template customization
- Call transcription and analysis
- Patient concern extraction
- Treatment recommendation assistance
- Appointment scheduling automation

## Component Structure

The application follows a modular component structure:

```
AppLayout
└── DashboardLayout
    ├── DashboardHeader
    ├── DashboardSidebar
    └── Dashboard pages (rendered in Outlet)
        ├── DashboardHome
        │   ├── DashboardStats
        │   └── DashboardCharts
        ├── CallHistoryPage
        │   └── CallHistoryCard
        ├── AppointmentsPage
        │   └── AppointmentCard
        ├── PatientRecordsPage
        │   └── PatientRecordCard
        └── AIPlaygroundPage
```

### Key Components

- **Layout Components**: Structure the application interface
- **Dashboard Components**: Display data and statistics
- **Card Components**: Present focused information in consistent formats
- **Detail View Components**: Show comprehensive information for specific records
- **UI Components**: Provide consistent interface elements throughout the app

## Authentication System

The authentication system implements:

1. **Login/Registration**:
   - Email/password authentication
   - Session management with Supabase

2. **Protected Routes**:
   - Session verification for dashboard access
   - Unauthorized access redirection

3. **Onboarding Flow**:
   - Profile completion process
   - Business information collection
   - AI assistant configuration

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```
   npm install
   ```
3. Configure environment variables:
   - Create `.env` file with Supabase credentials:
     ```
     VITE_SUPABASE_URL=your_supabase_url
     VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
     ```

4. Start the development server:
   ```
   npm run dev
   ```

5. Access the application:
   - The application now opens directly to the login screen
   - After login, you'll be redirected to the dashboard

## Development

- **Build**: `npm run build`
- **Preview**: `npm run preview`
- **Lint**: `npm run lint`
- **Type Check**: `npm run typecheck`
