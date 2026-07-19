/// <reference types="expo/types" />

// NOTE: Regenerate with: supabase gen types typescript --linked > types/supabase.ts

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type CollectorType =
  | 'amateur'
  | 'professional'
  | 'investor'
  | 'dealer'
  | 'gallery'
  | 'museum';

export type Database = {
  public: {
    Tables: {
      art_categories: {
        Row: {
          id: string;
          name: string;
          sort_order: number | null;
        };
        Insert: {
          id?: string;
          name: string;
          sort_order?: number | null;
        };
        Update: {
          id?: string;
          name?: string;
          sort_order?: number | null;
        };
        Relationships: [];
      };
      sub_art_categories: {
        Row: {
          id: string;
          category_id: string;
          name: string;
          sort_order: number | null;
        };
        Insert: {
          id?: string;
          category_id: string;
          name: string;
          sort_order?: number | null;
        };
        Update: {
          id?: string;
          category_id?: string;
          name?: string;
          sort_order?: number | null;
        };
        Relationships: [
          {
            foreignKeyName: 'sub_art_categories_category_id_fkey';
            columns: ['category_id'];
            isOneToOne: false;
            referencedRelation: 'art_categories';
            referencedColumns: ['id'];
          },
        ];
      };
      artwork_files: {
        Row: {
          id: string;
          artwork_id: string;
          file_url: string;
          file_type: 'image' | 'document';
          label: string | null;
          uploaded_at: string;
        };
        Insert: {
          id?: string;
          artwork_id: string;
          file_url: string;
          file_type: 'image' | 'document';
          label?: string | null;
          uploaded_at?: string;
        };
        Update: {
          id?: string;
          artwork_id?: string;
          file_url?: string;
          file_type?: 'image' | 'document';
          label?: string | null;
          uploaded_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'artwork_files_artwork_id_fkey';
            columns: ['artwork_id'];
            isOneToOne: false;
            referencedRelation: 'artworks';
            referencedColumns: ['id'];
          },
        ];
      };
      artwork_tags: {
        Row: {
          artwork_id: string;
          interest_id: string;
        };
        Insert: {
          artwork_id: string;
          interest_id: string;
        };
        Update: {
          artwork_id?: string;
          interest_id?: string;
        };
        Relationships: [];
      };
      artworks: {
        Row: {
          id: string;
          owner_id: string;
          category_id: string | null;
          title: string;
          artist: string | null;
          date_created: string | null;
          medium: string | null;
          provenance: string | null;
          acquisition_price: number | null;
          estimated_value: number | null;
          price_currency: string | null;
          price_visible: boolean | null;
          description: string | null;
          is_public: boolean | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          owner_id: string;
          category_id?: string | null;
          title: string;
          artist?: string | null;
          date_created?: string | null;
          medium?: string | null;
          provenance?: string | null;
          acquisition_price?: number | null;
          estimated_value?: number | null;
          price_currency?: string | null;
          price_visible?: boolean | null;
          description?: string | null;
          is_public?: boolean | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          owner_id?: string;
          category_id?: string | null;
          title?: string;
          artist?: string | null;
          date_created?: string | null;
          medium?: string | null;
          provenance?: string | null;
          acquisition_price?: number | null;
          estimated_value?: number | null;
          price_currency?: string | null;
          price_visible?: boolean | null;
          description?: string | null;
          is_public?: boolean | null;
          created_at?: string;
        };
        Relationships: [];
      };
      conversation_participants: {
        Row: {
          conversation_id: string;
          profile_id: string;
          status: 'pending' | 'accepted' | 'declined' | null;
          invited_by: string | null;
        };
        Insert: {
          conversation_id: string;
          profile_id: string;
          status?: 'pending' | 'accepted' | 'declined' | null;
          invited_by?: string | null;
        };
        Update: {
          conversation_id?: string;
          profile_id?: string;
          status?: 'pending' | 'accepted' | 'declined' | null;
          invited_by?: string | null;
        };
        Relationships: [];
      };
      conversations: {
        Row: {
          id: string;
          type: 'direct' | 'group' | null;
          name: string | null;
          created_by: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          type?: 'direct' | 'group' | null;
          name?: string | null;
          created_by?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          type?: 'direct' | 'group' | null;
          name?: string | null;
          created_by?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      event_tags: {
        Row: {
          event_id: string;
          interest_id: string;
        };
        Insert: {
          event_id: string;
          interest_id: string;
        };
        Update: {
          event_id?: string;
          interest_id?: string;
        };
        Relationships: [];
      };
      events: {
        Row: {
          id: string;
          organization_id: string;
          title: string | null;
          description: string | null;
          start_date: string | null;
          end_date: string | null;
          location: string | null;
          is_public: boolean | null;
        };
        Insert: {
          id?: string;
          organization_id: string;
          title?: string | null;
          description?: string | null;
          start_date?: string | null;
          end_date?: string | null;
          location?: string | null;
          is_public?: boolean | null;
        };
        Update: {
          id?: string;
          organization_id?: string;
          title?: string | null;
          description?: string | null;
          start_date?: string | null;
          end_date?: string | null;
          location?: string | null;
          is_public?: boolean | null;
        };
        Relationships: [];
      };
      follows: {
        Row: {
          follower_id: string;
          followee_id: string;
          created_at: string;
        };
        Insert: {
          follower_id: string;
          followee_id: string;
          created_at?: string;
        };
        Update: {
          follower_id?: string;
          followee_id?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      interests: {
        Row: {
          id: string;
          label: string;
          category: string | null;
        };
        Insert: {
          id?: string;
          label: string;
          category?: string | null;
        };
        Update: {
          id?: string;
          label?: string;
          category?: string | null;
        };
        Relationships: [];
      };
      messages: {
        Row: {
          id: string;
          conversation_id: string;
          sender_id: string | null;
          content: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          conversation_id: string;
          sender_id?: string | null;
          content?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          conversation_id?: string;
          sender_id?: string | null;
          content?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      organizations: {
        Row: {
          id: string;
          profile_id: string | null;
          org_type: 'dealer' | 'gallery' | 'museum' | 'cultural_org' | null;
          verified: boolean | null;
          website: string | null;
        };
        Insert: {
          id?: string;
          profile_id?: string | null;
          org_type?: 'dealer' | 'gallery' | 'museum' | 'cultural_org' | null;
          verified?: boolean | null;
          website?: string | null;
        };
        Update: {
          id?: string;
          profile_id?: string | null;
          org_type?: 'dealer' | 'gallery' | 'museum' | 'cultural_org' | null;
          verified?: boolean | null;
          website?: string | null;
        };
        Relationships: [];
      };
      profile_interests: {
        Row: {
          profile_id: string;
          interest_id: string;
        };
        Insert: {
          profile_id: string;
          interest_id: string;
        };
        Update: {
          profile_id?: string;
          interest_id?: string;
        };
        Relationships: [];
      };
      profiles: {
        Row: {
          id: string;
          username: string;
          display_name: string | null;
          bio: string | null;
          avatar_url: string | null;
          collector_type: CollectorType | null;
          is_public: boolean | null;
          location: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          username: string;
          display_name?: string | null;
          bio?: string | null;
          avatar_url?: string | null;
          collector_type?: CollectorType | null;
          is_public?: boolean | null;
          location?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          username?: string;
          display_name?: string | null;
          bio?: string | null;
          avatar_url?: string | null;
          collector_type?: CollectorType | null;
          is_public?: boolean | null;
          location?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      start_direct_conversation: {
        Args: {
          target_id: string;
        };
        Returns: string;
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

export type Tables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Row'];

export type Profile = Tables<'profiles'>;
export type Interest = Tables<'interests'>;
