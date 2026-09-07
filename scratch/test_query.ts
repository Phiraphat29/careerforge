import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

async function main() {
  const { data, error } = await supabase
    .from('interview_sessions')
    .select(`
      session_id,
      created_at,
      status,
      jobs (
        title,
        company
      ),
      report_cards (
        report_id,
        overall_score
      )
    `)
    .limit(2)

  console.log("Data:", JSON.stringify(data, null, 2))
  if (error) console.error("Error:", error)
}

main()
