import type { ClinicalCase, Species } from '../types'

export interface IntakeTemplate {
  id: string
  label: string
  species: Species
  chiefComplaint: string
  symptoms: string[]
  duration: string
  physicalExam: string
  history: string
}

export interface ReadinessResult {
  score: number
  tier: 'ready' | 'usable' | 'thin'
  label: string
  missing: string[]
  strengths: string[]
}

export interface CostEstimate {
  inputTokens: number
  outputTokens: number
  estimatedUsd: number
  label: string
}

export const intakeTemplates: IntakeTemplate[] = [
  {
    id: 'feline-uri',
    label: 'Felino respiratorio',
    species: 'cat',
    chiefComplaint: 'Estornudos y secrecion nasal en felino joven',
    symptoms: ['estornudos', 'secrecion nasal', 'hiporexia leve'],
    duration: '24-72 horas',
    physicalExam: 'Registrar temperatura, hidratacion, auscultacion y presencia de secrecion ocular.',
    history: 'Adopcion reciente, vacunas/desparasitacion pendientes o desconocidas.',
  },
  {
    id: 'canine-gi',
    label: 'Canino gastroenterico',
    species: 'dog',
    chiefComplaint: 'Vomitos y/o diarrea de inicio agudo',
    symptoms: ['vomitos', 'diarrea', 'decaimiento'],
    duration: 'Menos de 72 horas',
    physicalExam: 'Registrar hidratacion, dolor abdominal, temperatura y frecuencia cardiaca.',
    history: 'Indagar dieta, basura/cuerpo extrano, vacunas, antiparasitarios y toxicos.',
  },
  {
    id: 'drug-check',
    label: 'Chequeo farmacologico',
    species: 'cat',
    chiefComplaint: 'Revision de seguridad de medicacion indicada',
    symptoms: [],
    duration: 'Consulta puntual',
    physicalExam: 'Completar peso actual y condicion clinica antes de interpretar dosis.',
    history: 'Listar medicacion actual, dosis, concentracion, frecuencia y enfermedades previas.',
  },
]

export function evaluateReadiness(c: Partial<ClinicalCase>): ReadinessResult {
  const missing: string[] = []
  const strengths: string[] = []
  let score = 0

  if (c.species) {
    score += 12
    strengths.push('especie')
  } else missing.push('especie')

  if (c.chiefComplaint?.trim()) {
    score += 22
    strengths.push('motivo de consulta')
  } else missing.push('motivo de consulta')

  if (c.symptoms && c.symptoms.length > 0) {
    score += 12
    strengths.push('sintomas')
  } else missing.push('sintomas principales')

  if (c.duration?.trim()) {
    score += 8
    strengths.push('duracion')
  } else missing.push('duracion')

  if (c.weight && c.weight > 0) {
    score += 10
    strengths.push('peso')
  } else missing.push('peso')

  if (c.vitalSigns && Object.values(c.vitalSigns).some(Boolean)) {
    score += 12
    strengths.push('signos vitales')
  } else missing.push('signos vitales')

  if (c.physicalExam?.trim()) {
    score += 10
    strengths.push('examen fisico')
  } else missing.push('examen fisico')

  if (c.currentMedications && c.currentMedications.length > 0) {
    score += 6
    strengths.push('medicacion actual')
  }

  if (c.labResults && c.labResults.length > 0) {
    score += 8
    strengths.push('laboratorio')
  }

  const capped = Math.min(score, 100)
  if (capped >= 75) return { score: capped, tier: 'ready', label: 'Listo para IA', missing, strengths }
  if (capped >= 45) return { score: capped, tier: 'usable', label: 'Usable con cautela', missing, strengths }
  return { score: capped, tier: 'thin', label: 'Datos insuficientes', missing, strengths }
}

export function estimateDiagnosisCost(c: Partial<ClinicalCase>): CostEstimate {
  const serialized = JSON.stringify(c)
  const inputTokens = Math.ceil(serialized.length / 4) + 900
  const outputTokens = 850
  const estimatedUsd = Number((((inputTokens / 1000) * 0.0002) + ((outputTokens / 1000) * 0.0006)).toFixed(4))

  return {
    inputTokens,
    outputTokens,
    estimatedUsd,
    label: estimatedUsd < 0.002 ? 'muy bajo' : estimatedUsd < 0.01 ? 'bajo' : 'revisar',
  }
}
