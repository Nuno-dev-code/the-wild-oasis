
import { createClient } from '@supabase/supabase-js'

export const supabaseUrl = 'https://pnnoudldatkksjvyxsck.supabase.co'
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBubm91ZGxkYXRra3Nqdnl4c2NrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ5MjExMDAsImV4cCI6MjA3MDQ5NzEwMH0.SSxemqfdnQl6IoK4M2TB2EpiNjSm69Jq24zdF7gtrnU"
const supabase = createClient(supabaseUrl, supabaseKey)

export default supabase;