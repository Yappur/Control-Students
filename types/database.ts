export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          nombre: string;
          apellido: string;
          created_at: string;
        };
        Insert: {
          id: string;
          nombre: string;
          apellido: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          nombre?: string;
          apellido?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      students: {
        Row: {
          id: string;
          nombre: string;
          apellido: string;
          email: string | null;
          comision: string;
          observaciones: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          nombre: string;
          apellido: string;
          email?: string | null;
          comision: string;
          observaciones?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          nombre?: string;
          apellido?: string;
          email?: string | null;
          comision?: string;
          observaciones?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      tasks: {
        Row: {
          id: string;
          nombre: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          nombre: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          nombre?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      student_tasks: {
        Row: {
          id: string;
          student_id: string;
          task_id: string;
          feedback_done: boolean;
          issue_done: boolean;
          coins_done: boolean;
          assigned_at: string;
        };
        Insert: {
          id?: string;
          student_id: string;
          task_id: string;
          feedback_done?: boolean;
          issue_done?: boolean;
          coins_done?: boolean;
          assigned_at?: string;
        };
        Update: {
          id?: string;
          student_id?: string;
          task_id?: string;
          feedback_done?: boolean;
          issue_done?: boolean;
          coins_done?: boolean;
          assigned_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "student_tasks_student_id_fkey";
            columns: ["student_id"];
            isOneToOne: false;
            referencedRelation: "students";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "student_tasks_task_id_fkey";
            columns: ["task_id"];
            isOneToOne: false;
            referencedRelation: "tasks";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
