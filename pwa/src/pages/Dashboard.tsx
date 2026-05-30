import { Activity, Clock, ShieldAlert, FileText, ArrowRight, Stethoscope, CheckCircle2, Wifi, ClipboardCheck, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useStore } from '../store/useStore'

export default function Dashboard() {
  const { caseHistory } = useStore()

  const totalCases = caseHistory.length
  const criticalAlerts = caseHistory.reduce(
    (acc, h) => acc + h.diagnosis.safetyAlerts.filter((a) => a.severity === 'CRITICAL').length,
    0
  )
  const avgTime =
    caseHistory.length > 0
      ? (
          caseHistory.reduce((acc, h) => acc + (h.diagnosis.processingTime || 0), 0) /
          caseHistory.length
        ).toFixed(1)
      : '—'

  const recentCases = caseHistory.slice(0, 5)

  const stats = [
    { label: 'Casos Analizados', value: totalCases, icon: FileText, color: 'text-brand-600' },
    { label: 'Alertas Críticas', value: criticalAlerts, icon: ShieldAlert, color: 'text-red-500' },
    { label: 'Tiempo Promedio', value: `${avgTime}s`, icon: Clock, color: 'text-amber-500' },
  ]

  const operatingPillars = [
    { label: 'Plan SaaS incluido', value: 'Sin claves ni proveedores para el usuario', icon: ShieldCheck },
    { label: 'PWA instalable', value: 'Disponible en escritorio y movil', icon: Wifi },
    { label: 'Flujo clinico', value: 'Triaje, evidencia y seguridad para tus casos', icon: ClipboardCheck },
  ]

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Hero */}
      <div className="overflow-hidden rounded-2xl bg-slate-950 text-white shadow-xl shadow-slate-300/40 dark:shadow-slate-950/50">
        <div className="grid gap-6 p-6 lg:grid-cols-[1.2fr_0.8fr] lg:p-8">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-brand-100">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Copiloto clinico personal
            </div>
            <h1 className="text-3xl font-bold tracking-tight mb-3">Vetriage para tus casos</h1>
            <p className="max-w-2xl text-base leading-relaxed text-slate-300">
              Triage rapido, diferenciales proporcionales, seguridad farmacologica y evidencia PubMed
              en una PWA instalable dentro del servicio SaaS.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/app/nuevo-caso" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-brand-50">
                Nuevo caso <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/app/seguridad-farmacologica" className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10">
                Chequear medicacion
              </Link>
            </div>
          </div>
          <div className="grid gap-3">
            {operatingPillars.map(({ label, value, icon: Icon }) => (
              <div key={label} className="rounded-xl border border-white/10 bg-white/10 p-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-brand-400/20 p-2 text-brand-200">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{label}</p>
                    <p className="text-xs text-slate-300">{value}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="glass-card p-5 lg:col-span-2">
          <div className="flex items-start gap-3">
            <Stethoscope className="mt-1 h-5 w-5 text-brand-600" />
            <div>
              <h2 className="font-semibold">Modo operativo: menos friccion, mejores datos</h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                La app ahora empuja a casos con datos suficientes, aplica guardrails antes del analisis
                y ofrece plantillas para consultas frecuentes. La idea es que el resultado sea util,
                proporcional y rapido.
              </p>
            </div>
          </div>
        </div>
        <Link to="/app/nuevo-caso" className="glass-card p-5 transition-transform hover:-translate-y-0.5">
          <p className="text-sm font-semibold text-brand-700 dark:text-brand-300">Empezar en 30 segundos</p>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Usar plantilla de felino respiratorio, gastroenterico o chequeo farmacologico.
          </p>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="glass-card p-6 flex items-center gap-4">
            <div className={`p-3 rounded-xl bg-slate-100 dark:bg-slate-700 ${s.color}`}>
              <s.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-bold">{s.value}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Cases */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Activity className="w-5 h-5 text-brand-600" />
            Casos Recientes
          </h2>
          {caseHistory.length > 0 && (
            <Link to="/app/historial" className="text-brand-600 hover:text-brand-700 text-sm font-medium">
              Ver todos
            </Link>
          )}
        </div>

        {recentCases.length === 0 ? (
          <div className="text-center py-12 text-slate-400">
            <Stethoscope className="w-12 h-12 mx-auto mb-3 opacity-40" />
            <p>No hay casos aún. Creá tu primer caso clínico.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {recentCases.map((h, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">
                    {h.case.species === 'dog' ? '🐕' : h.case.species === 'cat' ? '🐈' : h.case.species === 'horse' ? '🐴' : h.case.species === 'bird' ? '🐦' : h.case.species === 'cattle' ? '🐄' : '🦎'}
                  </span>
                  <div>
                    <p className="font-medium">{h.case.patientName || 'Sin nombre'}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {h.case.breed} · {h.case.chiefComplaint?.slice(0, 50)}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-brand-600">
                    {h.diagnosis.differentials?.[0]?.diagnosis || '—'}
                  </p>
                  <p className="text-xs text-slate-400">
                    {h.diagnosis.timestamp ? new Date(h.diagnosis.timestamp).toLocaleDateString('es') : ''}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
