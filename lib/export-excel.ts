import * as XLSX from 'xlsx'
import type { Admission, CompetitionAdmission, SummerProgramAdmission } from '@/lib/types'

type SheetSpec = {
  name: string
  rows: Record<string, string | number | boolean | null>[]
  headers: string[]
}

/** Exports one or more data sheets into a downloadable .xlsx workbook. */
export function downloadExcelWorkbook(sheets: SheetSpec[], filename: string) {
  const workbook = XLSX.utils.book_new()
  for (const sheet of sheets) {
    const worksheet = sheet.rows.length
      ? XLSX.utils.json_to_sheet(sheet.rows, { header: sheet.headers })
      : XLSX.utils.aoa_to_sheet([sheet.headers])
    XLSX.utils.book_append_sheet(workbook, worksheet, sheet.name.slice(0, 31))
  }
  XLSX.writeFile(workbook, filename)
}

export const ADMISSION_HEADERS = [
  'Student Name',
  'Resident Country',
  'University',
  'University Country',
  'Program',
  'Admission Year',
  'Has Scholarship',
  'Scholarship Name',
  'Scholarship Amount',
  'University Logo URL',
  'Admission Screenshot URL',
  'Created At',
]

export function mapAdmissionsToExcel(rows: Admission[]) {
  return rows.map((row) => ({
    'Student Name': row.student_name,
    'Resident Country': row.country,
    'University': row.university,
    'University Country': row.university_location,
    'Program': row.program || '',
    'Admission Year': row.admission_year,
    'Has Scholarship': row.has_scholarship ? 'Yes' : 'No',
    'Scholarship Name': row.scholarship_name || '',
    'Scholarship Amount': row.scholarship_amount ?? '',
    'University Logo URL': row.university_logo_url || '',
    'Admission Screenshot URL': row.admission_screenshot_url || '',
    'Created At': row.created_at,
  }))
}

export const SUMMER_HEADERS = [
  'Student Name',
  'Resident Country',
  'Grade',
  'Summer Program',
  'Summer Program Country',
  'Attendance Type',
  'Created At',
]

export function mapSummerToExcel(rows: SummerProgramAdmission[]) {
  return rows.map((row) => ({
    'Student Name': row.student_name,
    'Resident Country': row.country,
    'Grade': row.grade,
    'Summer Program': row.summer_program,
    'Summer Program Country': row.summer_program_country,
    'Attendance Type': row.attendance_type,
    'Created At': row.created_at,
  }))
}

export const COMPETITION_HEADERS = [
  'Student Name',
  'Resident Country',
  'Grade',
  'Competition',
  'Competition Country',
  'Result / Award',
  'Created At',
]

export function mapCompetitionsToExcel(rows: CompetitionAdmission[]) {
  return rows.map((row) => ({
    'Student Name': row.student_name,
    'Resident Country': row.country,
    'Grade': row.grade,
    'Competition': row.competition,
    'Competition Country': row.competition_country,
    'Result / Award': row.result_award,
    'Created At': row.created_at,
  }))
}
