'use client'

import { FormEvent, useState } from 'react'
import { Download, Pencil, Plus, Trash2, X } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import type { CompetitionAdmission } from '@/lib/types'
import { countries, countryFlag } from '@/lib/countries'
import { COMPETITION_HEADERS, downloadExcelWorkbook, mapCompetitionsToExcel } from '@/lib/export-excel'

type CompetitionForm = { student_name: string; country: string; grade: string; competition: string; competition_country: string; result_award: string }
const blank: CompetitionForm = { student_name: '', country: '', grade: '', competition: '', competition_country: '', result_award: '' }

export function CompetitionAdmin({ initialAdmissions }: { initialAdmissions: CompetitionAdmission[] }) {
  const [items, setItems] = useState(initialAdmissions)
  const [form, setForm] = useState(blank)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)
  const supabase = createClient()

  function edit(item: CompetitionAdmission) {
    setEditingId(item.id)
    setForm({ student_name: item.student_name, country: item.country, grade: item.grade, competition: item.competition, competition_country: item.competition_country, result_award: item.result_award })
    setMessage('Editing competition record. Save changes when ready.')
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })
  }
  function cancel() { setEditingId(null); setForm(blank); setMessage('') }
  async function save(event: FormEvent) {
    event.preventDefault(); setSaving(true); setMessage('')
    const payload = { ...form, student_name: form.student_name.trim(), country: form.country.trim(), grade: form.grade.trim(), competition: form.competition.trim(), competition_country: form.competition_country.trim(), result_award: form.result_award.trim() }
    const result = editingId ? await supabase.from('competition_admissions').update(payload).eq('id', editingId).select().single() : await supabase.from('competition_admissions').insert(payload).select().single()
    const { data, error } = result
    setSaving(false)
    if (error) { setMessage(error.message); return }
    const saved = data as CompetitionAdmission
    setItems(current => editingId ? current.map(item => item.id === saved.id ? saved : item) : [saved, ...current])
    setEditingId(null); setForm(blank); setMessage(editingId ? 'Competition record updated.' : 'Competition record published.')
  }
  async function remove(id: string) { if (!confirm('Remove this competition record?')) return; const { error } = await supabase.from('competition_admissions').delete().eq('id', id); if (error) setMessage(error.message); else setItems(current => current.filter(item => item.id !== id)) }
  function downloadExcel() {
    downloadExcelWorkbook([{ name: 'Competition', rows: mapCompetitionsToExcel(items), headers: COMPETITION_HEADERS }], 'competition-records.xlsx')
  }

  return <section className="summer-admin-section">
    <div className="summer-admin-heading"><div><p className="eyebrow">COMPETITION</p><h2>Manage competition records</h2><p className="muted">These records appear under the Competition button on the public page.</p></div></div>
    <div className="admin-layout">
      <form className="add-card" onSubmit={save}>
        <h2>{editingId ? <Pencil size={20}/> : <Plus size={20}/>} {editingId ? 'Edit competition record' : 'Add competition record'}</h2>
        <label>Student full name<input required value={form.student_name} onChange={event => setForm({ ...form, student_name: event.target.value })} placeholder="e.g. Aarav Kumar" /></label>
        <div className="two-cols"><label>Resident country<span className="country-input"><span>{countryFlag(form.country)}</span><input list="competition-country-options" required value={form.country} onChange={event => setForm({ ...form, country: event.target.value })} placeholder="Search a country" /></span></label><label>Grade<input required value={form.grade} onChange={event => setForm({ ...form, grade: event.target.value })} placeholder="e.g. Grade 10" /></label></div>
        <datalist id="competition-country-options">{countries.map(([name, flag]) => <option key={name} value={name}>{flag} {name}</option>)}</datalist>
        <label>Competition<input required value={form.competition} onChange={event => setForm({ ...form, competition: event.target.value })} placeholder="e.g. International Mathematical Olympiad" /></label>
        <label>Competition country<input required value={form.competition_country} onChange={event => setForm({ ...form, competition_country: event.target.value })} placeholder="e.g. United States" /></label>
        <label>Result / award<input required value={form.result_award} onChange={event => setForm({ ...form, result_award: event.target.value })} placeholder="e.g. Gold Medal / Finalist" /></label>
        {message && <p className="status">{message}</p>}<button className="primary" disabled={saving}>{saving ? 'Saving…' : editingId ? 'Save changes' : 'Publish competition record'}</button>{editingId && <button className="cancel-edit" type="button" onClick={cancel}><X size={16}/> Cancel editing</button>}
      </form>
      <section className="records"><div className="records-head"><h2>Published competition records</h2><div style={{ display: 'flex', alignItems: 'center', gap: 12 }}><span>{items.length} total</span><button type="button" className="plain-btn" onClick={downloadExcel}><Download size={15}/> Download Excel</button></div></div>{items.map(item => <article className="record" key={item.id}><div><strong>{item.student_name}</strong><p>{item.competition} · {item.competition_country} · {item.result_award}</p></div><div className="record-actions"><button onClick={() => edit(item)} aria-label="Edit competition record"><Pencil size={17}/> Edit</button><button onClick={() => remove(item.id)} aria-label="Delete competition record"><Trash2 size={17}/></button></div></article>)}{!items.length && <p className="empty">No competition records published yet.</p>}</section>
    </div>
  </section>
}
