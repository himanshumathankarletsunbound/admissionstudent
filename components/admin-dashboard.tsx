'use client'

import { FormEvent, useEffect, useMemo, useState } from 'react'
import { Award, Download, ExternalLink, LogOut, MailPlus, Pencil, Plus, Trash2, Upload, Users, X } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import type { Admission, AllowedAdmin, CompetitionAdmission, SummerProgramAdmission } from '@/lib/types'
import { countries, countryFlag } from '@/lib/countries'
import { ADMISSION_HEADERS, COMPETITION_HEADERS, downloadExcelWorkbook, mapAdmissionsToExcel, mapCompetitionsToExcel, mapSummerToExcel, SUMMER_HEADERS } from '@/lib/export-excel'
import { SummerProgramAdmin } from '@/components/summer-program-admin'
import { CompetitionAdmin } from '@/components/competition-admin'

type UniversityOption = { name: string; location: string; logo_url: string | null }

const blank = { student_name: '', country: '', university_location: '', university: '', university_logo_url: '', admission_screenshot_url: '', program: '', has_scholarship: false, scholarship_name: '', scholarship_amount: '', admission_year: new Date().getFullYear() }

export function AdminDashboard({ initialAdmissions, initialAdmins, initialSummerAdmissions, initialCompetitionAdmissions }: { initialAdmissions: Admission[]; initialAdmins: AllowedAdmin[]; initialSummerAdmissions: SummerProgramAdmission[]; initialCompetitionAdmissions: CompetitionAdmission[] }) {
  const [items, setItems] = useState(initialAdmissions)
  const [admins, setAdmins] = useState(initialAdmins)
  const [approvedEmail, setApprovedEmail] = useState('')
  const [form, setForm] = useState(blank)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [universityOptions, setUniversityOptions] = useState<UniversityOption[]>([])
  const [showUniversityResults, setShowUniversityResults] = useState(false)
  const [screenshotFile, setScreenshotFile] = useState<File | null>(null)
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)
  const supabase = createClient()

  useEffect(() => { supabase.from('universities').select('name, country, logo_url').order('name').then(({ data, error }) => { if (error) setMessage('College list could not be loaded. Add colleges from the College list page.'); else setUniversityOptions((data || []).map(item => ({ name: item.name, location: item.country, logo_url: item.logo_url }))) }) }, [])
  const universityMatches = useMemo(() => { const term = form.university.trim().toLocaleLowerCase(); return term.length < 2 ? [] : universityOptions.filter(option => option.name.toLocaleLowerCase().includes(term)).slice(0, 8) }, [form.university, universityOptions])
  function selectUniversity(option: UniversityOption) { setForm({ ...form, university: option.name, university_location: option.location, university_logo_url: option.logo_url || form.university_logo_url }); setShowUniversityResults(false) }
  function edit(item: Admission) {
    setEditingId(item.id)
    setForm({ student_name: item.student_name, country: item.country, university_location: item.university_location, university: item.university, university_logo_url: item.university_logo_url || '', admission_screenshot_url: item.admission_screenshot_url || '', program: item.program || '', has_scholarship: item.has_scholarship, scholarship_name: item.scholarship_name || '', scholarship_amount: item.scholarship_amount?.toString() || '', admission_year: item.admission_year })
    setScreenshotFile(null)
    setMessage('Editing admission. Save changes when you are ready.')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  function cancelEdit() { setEditingId(null); setForm(blank); setScreenshotFile(null); setMessage('') }
  async function add(event: FormEvent) {
    event.preventDefault(); setSaving(true); setMessage('')
    let screenshotUrl = form.admission_screenshot_url.trim() || null
    if (screenshotFile) {
      const extension = screenshotFile.name.split('.').pop()?.toLowerCase() || 'png'
      const path = `${crypto.randomUUID()}.${extension}`
      const { error: uploadError } = await supabase.storage.from('admission-screenshots').upload(path, screenshotFile, { contentType: screenshotFile.type, upsert: false })
      if (uploadError) { setSaving(false); setMessage(uploadError.message); return }
      screenshotUrl = supabase.storage.from('admission-screenshots').getPublicUrl(path).data.publicUrl
    }
    const payload = { ...form, university_country: form.university_location, university_logo_url: form.university_logo_url || null, admission_screenshot_url: screenshotUrl, scholarship_name: form.has_scholarship ? form.scholarship_name.trim() : null, scholarship_amount: form.has_scholarship ? Number(form.scholarship_amount) : null }
    const result = editingId
      ? await supabase.from('admissions').update(payload).eq('id', editingId).select().single()
      : await supabase.from('admissions').insert(payload).select().single()
    const { data, error } = result
    setSaving(false)
    if (error) setMessage(error.message)
    else { const saved = data as Admission; setItems(editingId ? items.map(item => item.id === saved.id ? saved : item) : [saved, ...items]); setEditingId(null); setForm(blank); setScreenshotFile(null); setMessage(editingId ? 'Admission updated.' : 'Admission published.') }
  }
  async function remove(id: string) { if (!confirm('Remove this admission?')) return; const { error } = await supabase.from('admissions').delete().eq('id', id); if (error) setMessage(error.message); else setItems(items.filter(item => item.id !== id)) }
  async function addAdmin(event: FormEvent) { event.preventDefault(); const email = approvedEmail.trim().toLowerCase(); const { data, error } = await supabase.from('allowed_admin_emails').insert({ email }).select().single(); if (error) setMessage(error.message); else { setAdmins([...admins, data as AllowedAdmin]); setApprovedEmail(''); setMessage(`${email} can now sign in with Google.`) } }
  async function removeAdmin(email: string) { if (!confirm(`Remove ${email}'s admin access?`)) return; const { error } = await supabase.from('allowed_admin_emails').delete().eq('email', email); if (error) setMessage(error.message); else setAdmins(admins.filter(admin => admin.email !== email)) }
  async function logout() { await supabase.auth.signOut(); location.href = '/' }
  async function downloadAllExcel() {
    const [{ data: admData, error: admErr }, { data: sumData, error: sumErr }, { data: compData, error: compErr }] = await Promise.all([
      supabase.from('admissions').select('*').order('created_at', { ascending: false }),
      supabase.from('summer_program_admissions').select('*').order('created_at', { ascending: false }),
      supabase.from('competition_admissions').select('*').order('created_at', { ascending: false }),
    ])
    if (admErr || sumErr || compErr) { setMessage((admErr || sumErr || compErr)?.message || 'Could not export Excel.'); return }
    downloadExcelWorkbook([
      { name: 'University Admits', rows: mapAdmissionsToExcel((admData || []) as Admission[]), headers: ADMISSION_HEADERS },
      { name: 'Summer Program', rows: mapSummerToExcel((sumData || []) as SummerProgramAdmission[]), headers: SUMMER_HEADERS },
      { name: 'Competition', rows: mapCompetitionsToExcel((compData || []) as CompetitionAdmission[]), headers: COMPETITION_HEADERS },
    ], 'admit-ledger-data.xlsx')
  }
  function downloadAdmissionsExcel() {
    downloadExcelWorkbook([{ name: 'University Admits', rows: mapAdmissionsToExcel(items), headers: ADMISSION_HEADERS }], 'university-admits.xlsx')
  }

  return <main className="admin-page">
    <nav><a className="brand" href="/"><span>AL</span> Lets Unbound</a><div className="admin-nav-actions"><button type="button" className="plain-btn" onClick={downloadAllExcel}><Download size={17}/> Download Excel</button><a className="plain-btn" href="/admin/colleges">College list</a><button className="plain-btn" onClick={logout}><LogOut size={17}/> Sign out</button></div></nav>
    <div className="admin-content">
      <div><p className="eyebrow">ADMIN DASHBOARD</p><h1>Manage admissions</h1><p className="muted">Add a student record and it will appear on the public dashboard immediately.</p></div>
      <div className="admin-layout">
        <form className="add-card" onSubmit={add}>
          <h2>{editingId ? <Pencil size={20}/> : <Plus size={20}/>} {editingId ? 'Edit admission' : 'Add admission'}</h2>
          <label>Student full name<input required value={form.student_name} onChange={event => setForm({ ...form, student_name: event.target.value })} placeholder="e.g. Aarav Kumar" /></label>
          <div className="two-cols">
            <label>Resident country <small>Search or choose</small><span className="country-input"><span>{countryFlag(form.country)}</span><input list="country-options" required value={form.country} onChange={event => setForm({ ...form, country: event.target.value })} placeholder="Search a country" /></span></label>
            <label>University country <small>Filled from university choice</small><input required value={form.university_location} onChange={event => setForm({ ...form, university_location: event.target.value })} placeholder="e.g. United States" /></label>
          </div>
          <datalist id="country-options">{countries.map(([name, flag]) => <option key={name} value={name}>{flag} {name}</option>)}</datalist>
          <label>Admission year<input type="number" required value={form.admission_year} onChange={event => setForm({ ...form, admission_year: +event.target.value })} /></label>
          <label className="university-picker">University <small>Search the College list</small><input required autoComplete="off" value={form.university} onFocus={() => setShowUniversityResults(true)} onChange={event => { setForm({ ...form, university: event.target.value }); setShowUniversityResults(true) }} placeholder="Start typing a university name" />{showUniversityResults && universityMatches.length > 0 && <div className="university-results">{universityMatches.map(option => <button type="button" key={`${option.name}-${option.location}`} onMouseDown={event => { event.preventDefault(); selectUniversity(option) }}><strong>{option.name}</strong><span>{option.location}</span></button>)}</div>}</label>
          <label>University logo URL <small>(optional)</small><input type="url" value={form.university_logo_url} onChange={event => setForm({ ...form, university_logo_url: event.target.value })} placeholder="https://.../official-logo.png" /></label>
          <label>Admission screenshot URL <small>(optional)</small><input type="url" value={form.admission_screenshot_url} onChange={event => setForm({ ...form, admission_screenshot_url: event.target.value })} placeholder="https://.../admission-letter.png" /></label>
          <label>Or upload admission screenshot <small>JPEG, PNG, or WebP — maximum 5 MB</small><span className="file-input"><Upload size={16}/><input type="file" accept="image/jpeg,image/png,image/webp" onChange={event => setScreenshotFile(event.target.files?.[0] || null)} />{screenshotFile ? screenshotFile.name : 'Choose image'}</span></label>
          <label>Program <small>(optional)</small><input value={form.program} onChange={event => setForm({ ...form, program: event.target.value })} placeholder="e.g. Computer Science" /></label>
          <fieldset className="scholarship-field"><legend><Award size={17}/> Scholarship</legend><label className="toggle-control"><span><strong>Got scholarship?</strong><small>Show this achievement on the public dashboard.</small></span><input type="checkbox" checked={form.has_scholarship} onChange={event => setForm({ ...form, has_scholarship: event.target.checked, scholarship_name: event.target.checked ? form.scholarship_name : '', scholarship_amount: event.target.checked ? form.scholarship_amount : '' })}/><i aria-hidden="true" /></label>{form.has_scholarship && <div className="two-cols"><label>Scholarship name<input required value={form.scholarship_name} onChange={event => setForm({ ...form, scholarship_name: event.target.value })} placeholder="e.g. Merit Scholarship" /></label><label>Scholarship amount<input type="number" min="0" step="0.01" required value={form.scholarship_amount} onChange={event => setForm({ ...form, scholarship_amount: event.target.value })} placeholder="e.g. 25000" /></label></div>}</fieldset>
          {message && <p className="status">{message}</p>}<button className="primary" disabled={saving}>{saving ? 'Saving…' : editingId ? 'Save changes' : 'Publish admission'}</button>{editingId && <button className="cancel-edit" type="button" onClick={cancelEdit}><X size={16}/> Cancel editing</button>}
        </form>
        <section className="records"><div className="records-head"><h2>Published records</h2><div style={{ display: 'flex', alignItems: 'center', gap: 12 }}><span>{items.length} total</span><button type="button" className="plain-btn" onClick={downloadAdmissionsExcel}><Download size={15}/> Download Excel</button></div></div>{items.map(item => <article className="record" key={item.id}><div><strong>{item.student_name}</strong><p>{item.university} · {item.university_location}{item.has_scholarship ? ` · Scholarship: ${item.scholarship_name} (${item.scholarship_amount})` : ''}</p></div><div className="record-actions">{item.admission_screenshot_url && <a className="record-view" href={item.admission_screenshot_url} target="_blank" rel="noreferrer"><ExternalLink size={16}/> View</a>}<button onClick={() => edit(item)} aria-label="Edit admission"><Pencil size={17}/> Edit</button><button onClick={() => remove(item.id)} aria-label="Delete admission"><Trash2 size={17}/></button></div></article>)}{!items.length && <p className="empty">No admissions published yet.</p>}</section>
      </div>
      <SummerProgramAdmin initialAdmissions={initialSummerAdmissions} />
      <CompetitionAdmin initialAdmissions={initialCompetitionAdmissions} />
      <section className="users-card"><div><p className="eyebrow">ACCESS CONTROL</p><h2><Users size={20}/> Approved Google users</h2><p className="muted">Only these email addresses may access the admin dashboard.</p></div><form className="email-add" onSubmit={addAdmin}><input type="email" required value={approvedEmail} onChange={event => setApprovedEmail(event.target.value)} placeholder="name@company.com"/><button className="primary"><MailPlus size={16}/> Give access</button></form><div className="approved-list">{admins.map(admin => <div className="record" key={admin.email}><strong>{admin.email}</strong><button onClick={() => removeAdmin(admin.email)} aria-label="Remove admin access"><Trash2 size={17}/></button></div>)}</div></section>
    </div>
  </main>
}
