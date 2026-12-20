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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      agent_activity_log: {
        Row: {
          action: string
          actor_label: string | null
          actor_user_id: string | null
          client_id: string | null
          created_at: string
          duration_ms: number | null
          error_message: string | null
          id: string
          input: NonNullable<Json>
          result: NonNullable<Json>
          source: string
          success: boolean
          target_id: string | null
          target_type: string | null
          tool_name: string
        }
        ComputedFields: never
        Insert: {
          action?: string
          actor_label?: string | null
          actor_user_id?: string | null
          client_id?: string | null
          created_at?: string
          duration_ms?: number | null
          error_message?: string | null
          id?: string
          input?: NonNullable<Json>
          result?: NonNullable<Json>
          source?: string
          success?: boolean
          target_id?: string | null
          target_type?: string | null
          tool_name: string
        }
        Update: {
          action?: string
          actor_label?: string | null
          actor_user_id?: string | null
          client_id?: string | null
          created_at?: string
          duration_ms?: number | null
          error_message?: string | null
          id?: string
          input?: NonNullable<Json>
          result?: NonNullable<Json>
          source?: string
          success?: boolean
          target_id?: string | null
          target_type?: string | null
          tool_name?: string
        }
        Relationships: []
      }
      agent_chat_messages: {
        Row: {
          agent: string
          answered_by_model: string | null
          chat_id: string
          created_at: string | null
          id: string
          message: string
          model: string
          persona: string
        }
        ComputedFields: never
        Insert: {
          agent: string
          answered_by_model?: string | null
          chat_id: string
          created_at?: string | null
          id?: string
          message: string
          model: string
          persona: string
        }
        Update: {
          agent?: string
          answered_by_model?: string | null
          chat_id?: string
          created_at?: string | null
          id?: string
          message?: string
          model?: string
          persona?: string
        }
        Relationships: [
          {
            foreignKeyName: "agent_chat_messages_chat_id_fkey"
            columns: ["chat_id"]
            isOneToOne: false
            referencedRelation: "agent_chats"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_chats: {
        Row: {
          created_at: string | null
          deleted_at: string | null
          featured_at: string | null
          guest_key_id: string | null
          id: string
          is_public: boolean | null
          prompt: string
          real_view_count: number
          run_completed_at: string | null
          run_current_round: number | null
          run_error: string | null
          run_started_at: string | null
          run_status: string | null
          run_total_rounds: number | null
          scenario_id: string
          settings: Json | null
          share_id: string | null
          title: string
          updated_at: string | null
          user_id: string | null
          view_count: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          deleted_at?: string | null
          featured_at?: string | null
          guest_key_id?: string | null
          id?: string
          is_public?: boolean | null
          prompt: string
          real_view_count?: number
          run_completed_at?: string | null
          run_current_round?: number | null
          run_error?: string | null
          run_started_at?: string | null
          run_status?: string | null
          run_total_rounds?: number | null
          scenario_id: string
          settings?: Json | null
          share_id?: string | null
          title?: string
          updated_at?: string | null
          user_id?: string | null
          view_count?: number
        }
        Update: {
          created_at?: string | null
          deleted_at?: string | null
          featured_at?: string | null
          guest_key_id?: string | null
          id?: string
          is_public?: boolean | null
          prompt?: string
          real_view_count?: number
          run_completed_at?: string | null
          run_current_round?: number | null
          run_error?: string | null
          run_started_at?: string | null
          run_status?: string | null
          run_total_rounds?: number | null
          scenario_id?: string
          settings?: Json | null
          share_id?: string | null
          title?: string
          updated_at?: string | null
          user_id?: string | null
          view_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "agent_chats_guest_key_id_fkey"
            columns: ["guest_key_id"]
            isOneToOne: false
            referencedRelation: "agent_guest_keys"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_guest_keys: {
        Row: {
          claimed_at: string | null
          claimed_by: string | null
          created_at: string
          created_ip_hash: string | null
          credits_remaining: number
          id: string
          key_hash: string
          key_prefix: string
          last_used_at: string | null
          revoked_at: string | null
        }
        ComputedFields: never
        Insert: {
          claimed_at?: string | null
          claimed_by?: string | null
          created_at?: string
          created_ip_hash?: string | null
          credits_remaining?: number
          id?: string
          key_hash: string
          key_prefix: string
          last_used_at?: string | null
          revoked_at?: string | null
        }
        Update: {
          claimed_at?: string | null
          claimed_by?: string | null
          created_at?: string
          created_ip_hash?: string | null
          credits_remaining?: number
          id?: string
          key_hash?: string
          key_prefix?: string
          last_used_at?: string | null
          revoked_at?: string | null
        }
        Relationships: []
      }
      agent_profiles: {
        Row: {
          created_at: string | null
          description: string
          icon_name: string
          id: string
          instructions: string
          is_premium: boolean | null
          is_system: boolean | null
          name: string
          slug: string
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description: string
          icon_name: string
          id?: string
          instructions: string
          is_premium?: boolean | null
          is_system?: boolean | null
          name: string
          slug: string
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string
          icon_name?: string
          id?: string
          instructions?: string
          is_premium?: boolean | null
          is_system?: boolean | null
          name?: string
          slug?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      api_keys: {
        Row: {
          created_at: string
          id: string
          key_hash: string
          key_prefix: string
          last_used_at: string | null
          name: string
          revoked_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          key_hash: string
          key_prefix: string
          last_used_at?: string | null
          name: string
          revoked_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          key_hash?: string
          key_prefix?: string
          last_used_at?: string | null
          name?: string
          revoked_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      chat_analytics: {
        Row: {
          chat_id: string | null
          completed_at: string | null
          country_code: string | null
          created_at: string | null
          estimated_cost: number | null
          generation_duration_ms: number | null
          id: string
          ip_address: string | null
          is_guest: boolean | null
          models_used: string[] | null
          num_agents: number | null
          num_rounds: number | null
          prompt_preview: string | null
          scenario_id: string | null
          session_id: string | null
          started_at: string | null
          total_messages: number | null
          total_tokens_used: number | null
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          chat_id?: string | null
          completed_at?: string | null
          country_code?: string | null
          created_at?: string | null
          estimated_cost?: number | null
          generation_duration_ms?: number | null
          id?: string
          ip_address?: string | null
          is_guest?: boolean | null
          models_used?: string[] | null
          num_agents?: number | null
          num_rounds?: number | null
          prompt_preview?: string | null
          scenario_id?: string | null
          session_id?: string | null
          started_at?: string | null
          total_messages?: number | null
          total_tokens_used?: number | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          chat_id?: string | null
          completed_at?: string | null
          country_code?: string | null
          created_at?: string | null
          estimated_cost?: number | null
          generation_duration_ms?: number | null
          id?: string
          ip_address?: string | null
          is_guest?: boolean | null
          models_used?: string[] | null
          num_agents?: number | null
          num_rounds?: number | null
          prompt_preview?: string | null
          scenario_id?: string | null
          session_id?: string | null
          started_at?: string | null
          total_messages?: number | null
          total_tokens_used?: number | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chat_analytics_chat_id_fkey"
            columns: ["chat_id"]
            isOneToOne: false
            referencedRelation: "agent_chats"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_reactions: {
        Row: {
          created_at: string
          emoji: string
          id: string
          share_id: string
          visitor_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          emoji: string
          id?: string
          share_id: string
          visitor_id?: string | null
        }
        Update: {
          created_at?: string
          emoji?: string
          id?: string
          share_id?: string
          visitor_id?: string | null
        }
        Relationships: []
      }
      content_drafts: {
        Row: {
          author_label: string | null
          author_user_id: string | null
          body: string
          created_at: string
          id: string
          kind: string
          source_chat_ids: string[]
          status: string
          summary: string | null
          tags: string[]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_label?: string | null
          author_user_id?: string | null
          body: string
          created_at?: string
          id?: string
          kind?: string
          source_chat_ids?: string[]
          status?: string
          summary?: string | null
          tags?: string[]
          title: string
          updated_at?: string
        }
        Update: {
          author_label?: string | null
          author_user_id?: string | null
          body?: string
          created_at?: string
          id?: string
          kind?: string
          source_chat_ids?: string[]
          status?: string
          summary?: string | null
          tags?: string[]
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      credit_purchases: {
        Row: {
          amount_total: number | null
          created_at: string
          credits: number
          currency: string | null
          stripe_session_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_total?: number | null
          created_at?: string
          credits: number
          currency?: string | null
          stripe_session_id: string
          user_id: string
        }
        Update: {
          amount_total?: number | null
          created_at?: string
          credits?: number
          currency?: string | null
          stripe_session_id?: string
          user_id?: string
        }
        Relationships: []
      }
      curated_models: {
        Row: {
          avoid_cases: string[] | null
          category: string | null
          cons: string[] | null
          context_window: number | null
          created_at: string
          default_for_agent: string | null
          description: string | null
          disable_reasoning: boolean
          display_name: string
          id: string
          is_enabled: boolean
          is_free: boolean
          license_type: string | null
          model_id: string
          origin_region: string | null
          price_input: number | null
          price_output: number | null
          price_tier: string | null
          pricing_updated_at: string | null
          pros: string[] | null
          provider: string
          sort_order: number
          speed_rating: string | null
          supports_reasoning: boolean
          updated_at: string
          use_cases: string[] | null
        }
        ComputedFields: never
        Insert: {
          avoid_cases?: string[] | null
          category?: string | null
          cons?: string[] | null
          context_window?: number | null
          created_at?: string
          default_for_agent?: string | null
          description?: string | null
          disable_reasoning?: boolean
          display_name: string
          id?: string
          is_enabled?: boolean
          is_free?: boolean
          license_type?: string | null
          model_id: string
          origin_region?: string | null
          price_input?: number | null
          price_output?: number | null
          price_tier?: string | null
          pricing_updated_at?: string | null
          pros?: string[] | null
          provider: string
          sort_order?: number
          speed_rating?: string | null
          supports_reasoning?: boolean
          updated_at?: string
          use_cases?: string[] | null
        }
        Update: {
          avoid_cases?: string[] | null
          category?: string | null
          cons?: string[] | null
          context_window?: number | null
          created_at?: string
          default_for_agent?: string | null
          description?: string | null
          disable_reasoning?: boolean
          display_name?: string
          id?: string
          is_enabled?: boolean
          is_free?: boolean
          license_type?: string | null
          model_id?: string
          origin_region?: string | null
          price_input?: number | null
          price_output?: number | null
          price_tier?: string | null
          pricing_updated_at?: string | null
          pros?: string[] | null
          provider?: string
          sort_order?: number
          speed_rating?: string | null
          supports_reasoning?: boolean
          updated_at?: string
          use_cases?: string[] | null
        }
        Relationships: []
      }
      debate_views: {
        Row: {
          chat_id: string
          created_at: string | null
          viewed_on: string
          visitor_key: string
        }
        ComputedFields: never
        Insert: {
          chat_id: string
          created_at?: string | null
          viewed_on?: string
          visitor_key: string
        }
        Update: {
          chat_id?: string
          created_at?: string | null
          viewed_on?: string
          visitor_key?: string
        }
        Relationships: [
          {
            foreignKeyName: "debate_views_chat_id_fkey"
            columns: ["chat_id"]
            isOneToOne: false
            referencedRelation: "agent_chats"
            referencedColumns: ["id"]
          },
        ]
      }
      edge_rate_limits: {
        Row: {
          bucket: string
          count: number
          window_start: string
        }
        ComputedFields: never
        Insert: {
          bucket: string
          count?: number
          window_start: string
        }
        Update: {
          bucket?: string
          count?: number
          window_start?: string
        }
        Relationships: []
      }
      feature_flags: {
        Row: {
          created_at: string | null
          description: string | null
          enabled: boolean | null
          id: string
          key: string
          name: string
          numeric_value: number | null
          text_value: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          enabled?: boolean | null
          id?: string
          key: string
          name: string
          numeric_value?: number | null
          text_value?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          enabled?: boolean | null
          id?: string
          key?: string
          name?: string
          numeric_value?: number | null
          text_value?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      hall_of_shame: {
        Row: {
          agent_name: string
          chat_id: string | null
          context: string | null
          created_at: string
          id: string
          quote: string
          severity: number | null
          shame_type: string
          share_id: string | null
        }
        ComputedFields: never
        Insert: {
          agent_name: string
          chat_id?: string | null
          context?: string | null
          created_at?: string
          id?: string
          quote: string
          severity?: number | null
          shame_type?: string
          share_id?: string | null
        }
        Update: {
          agent_name?: string
          chat_id?: string | null
          context?: string | null
          created_at?: string
          id?: string
          quote?: string
          severity?: number | null
          shame_type?: string
          share_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "hall_of_shame_chat_id_fkey"
            columns: ["chat_id"]
            isOneToOne: false
            referencedRelation: "agent_chats"
            referencedColumns: ["id"]
          },
        ]
      }
      learn_blocks: {
        Row: {
          body: string
          created_at: string
          id: string
          kind: string
          meta: NonNullable<Json>
          position: number
          slug: string
          status: string
          tab: string
          title: string
          updated_at: string
          updated_by: string | null
          updated_by_label: string | null
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: string
          kind?: string
          meta?: NonNullable<Json>
          position?: number
          slug: string
          status?: string
          tab: string
          title: string
          updated_at?: string
          updated_by?: string | null
          updated_by_label?: string | null
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          kind?: string
          meta?: NonNullable<Json>
          position?: number
          slug?: string
          status?: string
          tab?: string
          title?: string
          updated_at?: string
          updated_by?: string | null
          updated_by_label?: string | null
        }
        Relationships: []
      }
      quick_prompts: {
        Row: {
          created_at: string | null
          id: string
          is_enabled: boolean
          scenario_id: string
          sort_order: number
          topic: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          is_enabled?: boolean
          scenario_id?: string
          sort_order?: number
          topic: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          is_enabled?: boolean
          scenario_id?: string
          sort_order?: number
          topic?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      user_credits: {
        Row: {
          created_at: string | null
          credits_remaining: number
          credits_used: number
          id: string
          token_budget: number
          tokens_used: number
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          credits_remaining?: number
          credits_used?: number
          id?: string
          token_budget?: number
          tokens_used?: number
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          credits_remaining?: number
          credits_used?: number
          id?: string
          token_budget?: number
          tokens_used?: number
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_profiles: {
        Row: {
          created_at: string | null
          display_name: string | null
          id: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          display_name?: string | null
          id?: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          display_name?: string | null
          id?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_token_usage: {
        Row: {
          chat_id: string | null
          completion_tokens: number
          created_at: string
          estimated_cost: number
          id: string
          model_id: string
          prompt_tokens: number
          requested_model_id: string | null
          total_tokens: number
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          chat_id?: string | null
          completion_tokens?: number
          created_at?: string
          estimated_cost?: number
          id?: string
          model_id: string
          prompt_tokens?: number
          requested_model_id?: string | null
          total_tokens?: number
          user_id?: string | null
        }
        Update: {
          chat_id?: string | null
          completion_tokens?: number
          created_at?: string
          estimated_cost?: number
          id?: string
          model_id?: string
          prompt_tokens?: number
          requested_model_id?: string | null
          total_tokens?: number
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "user_token_usage_chat_id_fkey"
            columns: ["chat_id"]
            isOneToOne: false
            referencedRelation: "agent_chats"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      assert_credit_caller: { Args: { p_user_id: string }; Returns: undefined }
      assert_nonnegative_tokens: {
        Args: { p_completion: number; p_prompt: number }
        Returns: undefined
      }
      bump_rate_limit: {
        Args: { p_bucket: string; p_max: number; p_window_seconds: number }
        Returns: boolean
      }
      claim_agent_key: {
        Args: { p_key_hash: string; p_user_id: string }
        Returns: {
          credits_added: number
          panels_moved: number
        }[]
      }
      get_shared_chat: {
        Args: { p_share_id: string }
        Returns: {
          created_at: string
          deleted_at: string
          id: string
          is_public: boolean
          prompt: string
          scenario_id: string
          settings: Json
          share_id: string
          title: string
          updated_at: string
          view_count: number
        }[]
      }
      get_user_email: { Args: { p_user_id: string }; Returns: string }
      grant_purchased_credits: {
        Args: {
          p_amount_total: number
          p_credits: number
          p_currency: string
          p_session_id: string
          p_user_id: string
        }
        Returns: {
          granted: boolean
          new_balance: number
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      increment_chat_view_count: {
        Args: { p_share_id: string }
        Returns: undefined
      }
      model_scoreboard: {
        Args: Record<PropertyKey, never>
        Returns: {
          answers: number
          avg_words: number
          debates: number
          model_id: string
          public_debates: number
          self_answered: number
          tracked_answers: number
          unsourced_answers: number
        }[]
      }
      record_debate_view: {
        Args: { p_share_id: string; p_visitor_key: string }
        Returns: undefined
      }
      refund_agent_guest_credit: {
        Args: { p_key_id: string }
        Returns: undefined
      }
      refund_credit: { Args: { p_user_id: string }; Returns: undefined }
      use_credit: {
        Args: { p_user_id: string }
        Returns: {
          new_remaining: number
          new_used: number
          success: boolean
        }[]
      }
      use_guest_key_credit: { Args: { p_key_hash: string }; Returns: number }
      use_tokens: {
        Args: {
          p_chat_id: string
          p_completion_tokens: number
          p_estimated_cost: number
          p_model_id: string
          p_prompt_tokens: number
          p_requested_model_id?: string
          p_user_id: string
        }
        Returns: {
          new_budget_remaining: number
          new_tokens_used: number
          success: boolean
        }[]
      }
    }
    Enums: {
      app_role: "admin" | "user"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
