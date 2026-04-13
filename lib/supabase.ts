import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://hihkxzolfvjywzvpdcxd.supabase.co"
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhpaGt4em9sZnZqeXd6dnBkY3hkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU2MTgwMzQsImV4cCI6MjA5MTE5NDAzNH0.LrRZC_v1vvozFAmdECvK1ZipSD9f5Afdc2DflrwBqZ0"

export const supabase = createClient(supabaseUrl, supabaseKey)