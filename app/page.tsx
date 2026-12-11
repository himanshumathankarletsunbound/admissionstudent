import { AdmissionsDashboard } from '@/components/dashboard'
import { HeroProgramToggle } from '@/components/hero-program-toggle'
import { createClient } from '@/lib/supabase/server'
import type { Admission, SummerProgramAdmission } from '@/lib/types'

export const revalidate = 0

export default async function Home() {
  const supabase = await createClient()
  // This database function returns only privacy-safe, already-masked student names.
  const [{ data }, { data: summerData }] = await Promise.all([supabase.rpc('get_public_admissions'), supabase.rpc('get_public_summer_program_admissions')])
  const admissions = (data || []) as Admission[]
  const summerAdmissions = (summerData || []) as SummerProgramAdmission[]
  return <main>
    <header className="hero"><div className="hero-results"><img className="hero-logo" src="/lets-unbound-logo.webp" alt="Lets Unbound" /><h1>An Admissions Report You Can Hold Us Accountable To</h1><p className="hero-season">Fall 2027 Admissions Results | Lets Unbound</p><p className="hero-summary">No inflated headlines. No selective storytelling. Just a transparent showcase of our students&apos; actual university admission outcomes.</p><p className="hero-accountability">REAL STUDENTS. ACTUAL OFFERS. COMPLETE ACCOUNTABILITY.</p><HeroProgramToggle /><div className="privacy-note"><span>✦</span> Student names are displayed confidentially to protect their privacy.</div></div></header>
    <AdmissionsDashboard admissions={admissions} summerAdmissions={summerAdmissions} />
    <footer>© {new Date().getFullYear()} Lets Unbound <span>•</span> Celebrating every student’s next chapter.</footer>
  </main>
}
