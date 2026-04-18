export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      ai_knowledge_gap: {
        Row: {
          context: string | null
          created_at: string
          first_seen_at: string
          id: string
          last_seen_at: string
          organization_id: string
          property_id: string | null
          question: string
          resolved_at: string | null
          seen_count: number
          updated_at: string
        }
        Insert: {
          context?: string | null
          created_at?: string
          first_seen_at?: string
          id?: string
          last_seen_at?: string
          organization_id: string
          property_id?: string | null
          question: string
          resolved_at?: string | null
          seen_count?: number
          updated_at?: string
        }
        Update: {
          context?: string | null
          created_at?: string
          first_seen_at?: string
          id?: string
          last_seen_at?: string
          organization_id?: string
          property_id?: string | null
          question?: string
          resolved_at?: string | null
          seen_count?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_knowledge_gap_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organization"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_knowledge_gap_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "property"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_run: {
        Row: {
          conversation_id: string | null
          created_at: string
          ended_at: string | null
          graph_name: string
          id: string
          input: Json
          langfuse_trace_id: string | null
          lead_id: string | null
          organization_id: string
          output: Json | null
          started_at: string
          status: string
          thread_id: string | null
          updated_at: string
        }
        Insert: {
          conversation_id?: string | null
          created_at?: string
          ended_at?: string | null
          graph_name: string
          id?: string
          input?: Json
          langfuse_trace_id?: string | null
          lead_id?: string | null
          organization_id: string
          output?: Json | null
          started_at?: string
          status?: string
          thread_id?: string | null
          updated_at?: string
        }
        Update: {
          conversation_id?: string | null
          created_at?: string
          ended_at?: string | null
          graph_name?: string
          id?: string
          input?: Json
          langfuse_trace_id?: string | null
          lead_id?: string | null
          organization_id?: string
          output?: Json | null
          started_at?: string
          status?: string
          thread_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_run_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversation"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_run_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "lead"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_run_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organization"
            referencedColumns: ["id"]
          },
        ]
      }
      appointment: {
        Row: {
          broker_id: string | null
          created_at: string
          created_by: string
          created_by_id: string | null
          duration_minutes: number
          id: string
          kind: string
          lead_id: string
          location: Json
          notes: string | null
          organization_id: string
          outcome_notes: string | null
          property_id: string | null
          scheduled_at: string
          status: string
          updated_at: string
        }
        Insert: {
          broker_id?: string | null
          created_at?: string
          created_by: string
          created_by_id?: string | null
          duration_minutes?: number
          id?: string
          kind: string
          lead_id: string
          location?: Json
          notes?: string | null
          organization_id: string
          outcome_notes?: string | null
          property_id?: string | null
          scheduled_at: string
          status?: string
          updated_at?: string
        }
        Update: {
          broker_id?: string | null
          created_at?: string
          created_by?: string
          created_by_id?: string | null
          duration_minutes?: number
          id?: string
          kind?: string
          lead_id?: string
          location?: Json
          notes?: string | null
          organization_id?: string
          outcome_notes?: string | null
          property_id?: string | null
          scheduled_at?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "appointment_broker_id_fkey"
            columns: ["broker_id"]
            isOneToOne: false
            referencedRelation: "user_profile"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointment_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "lead"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointment_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organization"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointment_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "property"
            referencedColumns: ["id"]
          },
        ]
      }
      appointment_reminder: {
        Row: {
          appointment_id: string
          channel: string
          created_at: string
          id: string
          send_at: string
          sent_at: string | null
          status: string
          updated_at: string
        }
        Insert: {
          appointment_id: string
          channel: string
          created_at?: string
          id?: string
          send_at: string
          sent_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          appointment_id?: string
          channel?: string
          created_at?: string
          id?: string
          send_at?: string
          sent_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "appointment_reminder_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "appointment"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_log: {
        Row: {
          action: string
          actor_id: string | null
          actor_type: string
          created_at: string
          id: string
          ip: string | null
          organization_id: string
          payload: Json
          resource_id: string | null
          resource_type: string
          user_agent: string | null
        }
        Insert: {
          action: string
          actor_id?: string | null
          actor_type: string
          created_at?: string
          id?: string
          ip?: string | null
          organization_id: string
          payload?: Json
          resource_id?: string | null
          resource_type: string
          user_agent?: string | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          actor_type?: string
          created_at?: string
          id?: string
          ip?: string | null
          organization_id?: string
          payload?: Json
          resource_id?: string | null
          resource_type?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "audit_log_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organization"
            referencedColumns: ["id"]
          },
        ]
      }
      automation: {
        Row: {
          created_at: string
          enabled: boolean
          id: string
          kind: string
          name: string
          organization_id: string
          steps: Json
          trigger: Json
          updated_at: string
        }
        Insert: {
          created_at?: string
          enabled?: boolean
          id?: string
          kind: string
          name: string
          organization_id: string
          steps?: Json
          trigger?: Json
          updated_at?: string
        }
        Update: {
          created_at?: string
          enabled?: boolean
          id?: string
          kind?: string
          name?: string
          organization_id?: string
          steps?: Json
          trigger?: Json
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "automation_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organization"
            referencedColumns: ["id"]
          },
        ]
      }
      automation_run: {
        Row: {
          automation_id: string
          created_at: string
          current_step: number
          id: string
          lead_id: string
          next_action_at: string | null
          paused_at: string | null
          status: string
          updated_at: string
        }
        Insert: {
          automation_id: string
          created_at?: string
          current_step?: number
          id?: string
          lead_id: string
          next_action_at?: string | null
          paused_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          automation_id?: string
          created_at?: string
          current_step?: number
          id?: string
          lead_id?: string
          next_action_at?: string | null
          paused_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "automation_run_automation_id_fkey"
            columns: ["automation_id"]
            isOneToOne: false
            referencedRelation: "automation"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "automation_run_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "lead"
            referencedColumns: ["id"]
          },
        ]
      }
      conversation: {
        Row: {
          ai_state: string
          assignee_type: string
          assignee_user_id: string | null
          channel: string
          created_at: string
          external_id: string | null
          id: string
          last_message_at: string | null
          lead_id: string
          organization_id: string
          status: string
          summary: string | null
          unread_count: number
          updated_at: string
        }
        Insert: {
          ai_state?: string
          assignee_type?: string
          assignee_user_id?: string | null
          channel?: string
          created_at?: string
          external_id?: string | null
          id?: string
          last_message_at?: string | null
          lead_id: string
          organization_id: string
          status?: string
          summary?: string | null
          unread_count?: number
          updated_at?: string
        }
        Update: {
          ai_state?: string
          assignee_type?: string
          assignee_user_id?: string | null
          channel?: string
          created_at?: string
          external_id?: string | null
          id?: string
          last_message_at?: string | null
          lead_id?: string
          organization_id?: string
          status?: string
          summary?: string | null
          unread_count?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversation_assignee_user_id_fkey"
            columns: ["assignee_user_id"]
            isOneToOne: false
            referencedRelation: "user_profile"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversation_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "lead"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversation_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organization"
            referencedColumns: ["id"]
          },
        ]
      }
      hitl_request: {
        Row: {
          ai_run_id: string | null
          conversation_id: string | null
          created_at: string
          id: string
          kind: string
          lead_id: string | null
          organization_id: string
          proposal: Json
          reason: string | null
          resolution: Json | null
          resolved_at: string | null
          resolved_by_user_id: string | null
          status: string
          updated_at: string
        }
        Insert: {
          ai_run_id?: string | null
          conversation_id?: string | null
          created_at?: string
          id?: string
          kind: string
          lead_id?: string | null
          organization_id: string
          proposal?: Json
          reason?: string | null
          resolution?: Json | null
          resolved_at?: string | null
          resolved_by_user_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          ai_run_id?: string | null
          conversation_id?: string | null
          created_at?: string
          id?: string
          kind?: string
          lead_id?: string | null
          organization_id?: string
          proposal?: Json
          reason?: string | null
          resolution?: Json | null
          resolved_at?: string | null
          resolved_by_user_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "hitl_request_ai_run_id_fkey"
            columns: ["ai_run_id"]
            isOneToOne: false
            referencedRelation: "ai_run"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hitl_request_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversation"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hitl_request_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "lead"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hitl_request_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organization"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hitl_request_resolved_by_user_id_fkey"
            columns: ["resolved_by_user_id"]
            isOneToOne: false
            referencedRelation: "user_profile"
            referencedColumns: ["id"]
          },
        ]
      }
      lead: {
        Row: {
          assigned_broker_id: string | null
          budget_max: number | null
          budget_min: number | null
          created_at: string
          email: string | null
          id: string
          interests: Json
          last_human_interaction_at: string | null
          last_message_at: string | null
          name: string | null
          next_followup_at: string | null
          objections: Json
          organization_id: string
          phone: string | null
          purchase_horizon_days: number | null
          score: number
          source: string | null
          stage_id: string | null
          temperature: string
          updated_at: string
        }
        Insert: {
          assigned_broker_id?: string | null
          budget_max?: number | null
          budget_min?: number | null
          created_at?: string
          email?: string | null
          id?: string
          interests?: Json
          last_human_interaction_at?: string | null
          last_message_at?: string | null
          name?: string | null
          next_followup_at?: string | null
          objections?: Json
          organization_id: string
          phone?: string | null
          purchase_horizon_days?: number | null
          score?: number
          source?: string | null
          stage_id?: string | null
          temperature?: string
          updated_at?: string
        }
        Update: {
          assigned_broker_id?: string | null
          budget_max?: number | null
          budget_min?: number | null
          created_at?: string
          email?: string | null
          id?: string
          interests?: Json
          last_human_interaction_at?: string | null
          last_message_at?: string | null
          name?: string | null
          next_followup_at?: string | null
          objections?: Json
          organization_id?: string
          phone?: string | null
          purchase_horizon_days?: number | null
          score?: number
          source?: string | null
          stage_id?: string | null
          temperature?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_assigned_broker_id_fkey"
            columns: ["assigned_broker_id"]
            isOneToOne: false
            referencedRelation: "user_profile"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organization"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_stage_id_fkey"
            columns: ["stage_id"]
            isOneToOne: false
            referencedRelation: "pipeline_stage"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_event: {
        Row: {
          actor_id: string | null
          actor_type: string
          created_at: string
          id: string
          lead_id: string
          payload: Json
          type: string
        }
        Insert: {
          actor_id?: string | null
          actor_type: string
          created_at?: string
          id?: string
          lead_id: string
          payload?: Json
          type: string
        }
        Update: {
          actor_id?: string | null
          actor_type?: string
          created_at?: string
          id?: string
          lead_id?: string
          payload?: Json
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_event_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "lead"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_property: {
        Row: {
          created_at: string
          id: string
          interest_level: string | null
          lead_id: string
          notes: string | null
          property_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          interest_level?: string | null
          lead_id: string
          notes?: string | null
          property_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          interest_level?: string | null
          lead_id?: string
          notes?: string | null
          property_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_property_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "lead"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_property_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "property"
            referencedColumns: ["id"]
          },
        ]
      }
      message: {
        Row: {
          content: string | null
          conversation_id: string
          created_at: string
          direction: string
          external_id: string | null
          external_status: string | null
          id: string
          media_type: string | null
          media_url: string | null
          metadata: Json
          sender_type: string
          sender_user_id: string | null
          updated_at: string
        }
        Insert: {
          content?: string | null
          conversation_id: string
          created_at?: string
          direction: string
          external_id?: string | null
          external_status?: string | null
          id?: string
          media_type?: string | null
          media_url?: string | null
          metadata?: Json
          sender_type: string
          sender_user_id?: string | null
          updated_at?: string
        }
        Update: {
          content?: string | null
          conversation_id?: string
          created_at?: string
          direction?: string
          external_id?: string | null
          external_status?: string | null
          id?: string
          media_type?: string | null
          media_url?: string | null
          metadata?: Json
          sender_type?: string
          sender_user_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "message_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversation"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "message_sender_user_id_fkey"
            columns: ["sender_user_id"]
            isOneToOne: false
            referencedRelation: "user_profile"
            referencedColumns: ["id"]
          },
        ]
      }
      organization: {
        Row: {
          created_at: string
          id: string
          logo_url: string | null
          name: string
          settings: Json
          slug: string
          timezone: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          logo_url?: string | null
          name: string
          settings?: Json
          slug: string
          timezone?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          logo_url?: string | null
          name?: string
          settings?: Json
          slug?: string
          timezone?: string
          updated_at?: string
        }
        Relationships: []
      }
      organization_member: {
        Row: {
          created_at: string
          id: string
          organization_id: string
          role: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          organization_id: string
          role: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          organization_id?: string
          role?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "organization_member_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organization"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "organization_member_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "user_profile"
            referencedColumns: ["id"]
          },
        ]
      }
      pipeline_stage: {
        Row: {
          color: string | null
          created_at: string
          id: string
          is_lost: boolean
          is_won: boolean
          name: string
          organization_id: string
          position: number
          updated_at: string
        }
        Insert: {
          color?: string | null
          created_at?: string
          id?: string
          is_lost?: boolean
          is_won?: boolean
          name: string
          organization_id: string
          position: number
          updated_at?: string
        }
        Update: {
          color?: string | null
          created_at?: string
          id?: string
          is_lost?: boolean
          is_won?: boolean
          name?: string
          organization_id?: string
          position?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pipeline_stage_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organization"
            referencedColumns: ["id"]
          },
        ]
      }
      property: {
        Row: {
          address: Json
          cover_image_url: string | null
          created_at: string
          delivery_date: string | null
          description: string | null
          developer: string | null
          differentials: Json
          gallery: Json
          id: string
          launch_date: string | null
          metadata: Json
          name: string
          organization_id: string
          price_max: number | null
          price_min: number | null
          slug: string
          status: string
          updated_at: string
        }
        Insert: {
          address?: Json
          cover_image_url?: string | null
          created_at?: string
          delivery_date?: string | null
          description?: string | null
          developer?: string | null
          differentials?: Json
          gallery?: Json
          id?: string
          launch_date?: string | null
          metadata?: Json
          name: string
          organization_id: string
          price_max?: number | null
          price_min?: number | null
          slug: string
          status?: string
          updated_at?: string
        }
        Update: {
          address?: Json
          cover_image_url?: string | null
          created_at?: string
          delivery_date?: string | null
          description?: string | null
          developer?: string | null
          differentials?: Json
          gallery?: Json
          id?: string
          launch_date?: string | null
          metadata?: Json
          name?: string
          organization_id?: string
          price_max?: number | null
          price_min?: number | null
          slug?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "property_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organization"
            referencedColumns: ["id"]
          },
        ]
      }
      property_chunk: {
        Row: {
          content: string
          created_at: string
          document_id: string | null
          embedding: string | null
          id: string
          metadata: Json
          property_id: string
          updated_at: string
        }
        Insert: {
          content: string
          created_at?: string
          document_id?: string | null
          embedding?: string | null
          id?: string
          metadata?: Json
          property_id: string
          updated_at?: string
        }
        Update: {
          content?: string
          created_at?: string
          document_id?: string | null
          embedding?: string | null
          id?: string
          metadata?: Json
          property_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "property_chunk_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "property_document"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "property_chunk_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "property"
            referencedColumns: ["id"]
          },
        ]
      }
      property_document: {
        Row: {
          created_at: string
          file_size: number | null
          file_url: string
          id: string
          ingest_status: string
          ingested_at: string | null
          kind: string
          mime_type: string | null
          property_id: string
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          file_size?: number | null
          file_url: string
          id?: string
          ingest_status?: string
          ingested_at?: string | null
          kind: string
          mime_type?: string | null
          property_id: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          file_size?: number | null
          file_url?: string
          id?: string
          ingest_status?: string
          ingested_at?: string | null
          kind?: string
          mime_type?: string | null
          property_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "property_document_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "property"
            referencedColumns: ["id"]
          },
        ]
      }
      property_faq: {
        Row: {
          answer: string
          created_at: string
          id: string
          property_id: string
          question: string
          tags: Json
          updated_at: string
        }
        Insert: {
          answer: string
          created_at?: string
          id?: string
          property_id: string
          question: string
          tags?: Json
          updated_at?: string
        }
        Update: {
          answer?: string
          created_at?: string
          id?: string
          property_id?: string
          question?: string
          tags?: Json
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "property_faq_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "property"
            referencedColumns: ["id"]
          },
        ]
      }
      property_unit_type: {
        Row: {
          area_max: number | null
          area_min: number | null
          bathrooms: number | null
          bedrooms: number | null
          created_at: string
          floor_plan_url: string | null
          id: string
          name: string
          parking_spots: number | null
          price_max: number | null
          price_min: number | null
          property_id: string
          updated_at: string
        }
        Insert: {
          area_max?: number | null
          area_min?: number | null
          bathrooms?: number | null
          bedrooms?: number | null
          created_at?: string
          floor_plan_url?: string | null
          id?: string
          name: string
          parking_spots?: number | null
          price_max?: number | null
          price_min?: number | null
          property_id: string
          updated_at?: string
        }
        Update: {
          area_max?: number | null
          area_min?: number | null
          bathrooms?: number | null
          bedrooms?: number | null
          created_at?: string
          floor_plan_url?: string | null
          id?: string
          name?: string
          parking_spots?: number | null
          price_max?: number | null
          price_min?: number | null
          property_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "property_unit_type_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "property"
            referencedColumns: ["id"]
          },
        ]
      }
      user_profile: {
        Row: {
          auth_user_id: string
          avatar_url: string | null
          created_at: string
          default_organization_id: string | null
          id: string
          name: string
          phone: string | null
          updated_at: string
        }
        Insert: {
          auth_user_id: string
          avatar_url?: string | null
          created_at?: string
          default_organization_id?: string | null
          id?: string
          name: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          auth_user_id?: string
          avatar_url?: string | null
          created_at?: string
          default_organization_id?: string | null
          id?: string
          name?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_profile_default_organization_id_fkey"
            columns: ["default_organization_id"]
            isOneToOne: false
            referencedRelation: "organization"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      current_user_profile_id: { Args: never; Returns: string }
      is_org_member: { Args: { org_id: string }; Returns: boolean }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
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
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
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
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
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
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
