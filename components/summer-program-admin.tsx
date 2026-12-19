'use client'

import { FormEvent, useState } from 'react'
import { Download, Pencil, Plus, Trash2, X } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import type { SummerProgramAdmission } from '@/lib/types'
import { countries, countryFlag } from '@/lib/countries'
import { downloadExcelWorkbook, mapSummerToExcel, SUMMER_HEADERS } from '@/lib/export-excel'

type SummerForm = { student_name: string; country: string; grade: string; summer_program: string; summer_program_country: string; attendance_type: 'Resident' | 'Online' }
const blank: SummerForm = { student_name: '', country: '', grade: '', summer_program: '', summer_program_country: '', attendance_type: 'Resident' }

export function SummerProgramAdmin({ initialAdmissions }: { initialAdmissions: SummerProgramAdmission[] }) {
  const [items, setItems] = useState(initialAdmissions)
  const [form, setForm] = useState(blank)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)
  const supabase = createClient()

  function edit(item: SummerProgramAdmission) {
    setEditingId(item.id)
    setForm({ student_name: item.student_name, country: item.country, grade: item.grade, summer_program: item.summer_program, summer_program_country: item.summer_program_country, attendance_type: item.attendance_type })
    setMessage('Editing summer program admission. Save changes when ready.')
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })
  }
  function cancel() { setEditingId(null); setForm(blank); setMessage('') }
  async function save(event: FormEvent) {
    event.preventDefault(); setSaving(true); setMessage('')
    const payload = { ...form, student_name: form.student_name.trim(), country: form.country.trim(), grade: form.grade.trim(), summer_program: form.summer_program.trim(), summer_program_country: form.summer_program_country.trim() }
    const result = editingId ? await supabase.from('summer_program_admissions').update(payload).eq('id', editingId).select().single() : await supabase.from('summer_program_admissions').insert(payload).select().single()
    const { data, error } = result
    setSaving(false)
    if (error) { setMessage(error.message); return }
    const saved = data as SummerProgramAdmission
    setItems(current => editingId ? current.map(item => item.id === saved.id ? saved : item) : [saved, ...current])
    setEditingId(null); setForm(blank); setMessage(editingId ? 'Summer program admission updated.' : 'Summer program admission published.')
  }
  async function remove(id: string) { if (!confirm('Remove this summer program admission?')) return; const { error } = await supabase.from('summer_program_admissions').delete().eq('id', id); if (error) setMessage(error.message); else setItems(current => current.filter(item => item.id !== id)) }
  function downloadExcel() {
    downloadExcelWorkbook([{ name: 'Summer Program', rows: mapSummerToExcel(items), headers: SUMMER_HEADERS }], 'summer-program-admits.xlsx')
  }

  return <section className="summer-admin-section">
    <div className="summer-admin-heading"><div><p className="eyebrow">SUMMER PROGRAM ADMITS</p><h2>Manage summer program admissions</h2><p className="muted">These records appear under the Summer program admits button on the public page.</p></div></div>
    <div className="admin-layout">
      <form className="add-card" onSubmit={save}>
        <h2>{editingId ? <Pencil size={20}/> : <Plus size={20}/>} {editingId ? 'Edit summer admission' : 'Add summer admission'}</h2>
        <label>Student full name<input required value={form.student_name} onChange={event => setForm({ ...form, student_name: event.target.value })} placeholder="e.g. Aarav Kumar" /></label>
        <div className="two-cols"><label>Resident country<span className="country-input"><span>{countryFlag(form.country)}</span><input list="summer-country-options" required value={form.country} onChange={event => setForm({ ...form, country: event.target.value })} placeholder="Search a country" /></span></label><label>Grade<input required value={form.grade} onChange={event => setForm({ ...form, grade: event.target.value })} placeholder="e.g. Grade 10" /></label></div>
        <datalist id="summer-country-options">{countries.map(([name, flag]) => <option key={name} value={name}>{flag} {name}</option>)}</datalist>
        <label>Summer program<input required value={form.summer_program} onChange={event => setForm({ ...form, summer_program: event.target.value })} placeholder="e.g. Yale Young Global Scholars" /></label>
        <label>Summer program country<input required value={form.summer_program_country} onChange={event => setForm({ ...form, summer_program_country: event.target.value })} placeholder="e.g. United States" /></label>
        <label>Resident or online<select value={form.attendance_type} onChange={event => setForm({ ...form, attendance_type: event.target.value as 'Resident' | 'Online' })}><option>Resident</option><option>Online</option></select></label>
        {message && <p className="status">{message}</p>}<button className="primary" disabled={saving}>{saving ? 'Saving…' : editingId ? 'Save changes' : 'Publish summer admission'}</button>{editingId && <button className="cancel-edit" type="button" onClick={cancel}><X size={16}/> Cancel editing</button>}
      </form>
      <section className="records"><div className="records-head"><h2>Published summer records</h2><div style={{ display: 'flex', alignItems: 'center', gap: 12 }}><span>{items.length} total</span><button type="button" className="plain-btn" onClick={downloadExcel}><Download size={15}/> Download Excel</button></div></div>{items.map(item => <article className="record" key={item.id}><div><strong>{item.student_name}</strong><p>{item.summer_program} · {item.summer_program_country} · {item.attendance_type}</p></div><div className="record-actions"><button onClick={() => edit(item)} aria-label="Edit summer program admission"><Pencil size={17}/> Edit</button><button onClick={() => remove(item.id)} aria-label="Delete summer program admission"><Trash2 size={17}/></button></div></article>)}{!items.length && <p className="empty">No summer program admissions published yet.</p>}</section>
    </div>
  </section>
}
