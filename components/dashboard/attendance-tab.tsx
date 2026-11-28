"use client"

import { useEffect, useState, useMemo } from "react"
import {
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Sparkles,
  BookOpen,
  User,
  Building2,
  LogIn,
  LogOut,
  ArrowRight,
  ShieldCheck
} from "lucide-react"

export interface WorkshopAttendanceItem {
  registration_id: string
  workshop_id: string
  workshop_title: string
  track: string
  slot_id?: string
  date: string
  start_time: string
  end_time: string
  venue_id?: string
  venue_name?: string
  building?: string
  room?: string
  instructor_name?: string
  status: "registered" | "checked_in" | "completed"
  check_in_at?: string | null
  check_out_at?: string | null
}

interface MyAttendanceData {
  has_ticket: boolean
  attendee_name: string
  attendee_email: string
  workshops: WorkshopAttendanceItem[]
  total_attended: number
}

interface AttendanceTabProps {
  onSwitchToWorkshops?: () => void
}

function formatTime(isoStr?: string | null): string {
  if (!isoStr) return "—"
  try {
    const d = new Date(isoStr)
    return d.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    })
  } catch {
    return isoStr
  }
}

export function AttendanceTab({ onSwitchToWorkshops }: AttendanceTabProps) {
  const [data, setData] = useState<MyAttendanceData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filter, setFilter] = useState<"all" | "completed" | "checked_in" | "registered">("all")

  async function fetchAttendance() {
    try {
      setLoading(true)
      setError(null)
      const res = await fetch("/api/attendance/my")
      if (!res.ok) {
        const errJson = await res.json().catch(() => null)
        throw new Error(errJson?.detail || "Failed to load attendance")
      }
      const json: MyAttendanceData = await res.json()
      setData(json)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error loading attendance")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAttendance()
  }, [])

  const workshops = data?.workshops || []

  const stats = useMemo(() => {
    const total = workshops.length
    const checkedIn = workshops.filter((w) => w.status === "checked_in").length
    const completed = workshops.filter((w) => w.status === "completed").length
    const registered = workshops.filter((w) => w.status === "registered").length
    return { total, checkedIn, completed, registered }
  }, [workshops])

  const filteredWorkshops = useMemo(() => {
    if (filter === "all") return workshops
    return workshops.filter((w) => w.status === filter)
  }, [workshops, filter])

  if (loading && !data) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <RefreshCw className="h-8 w-8 animate-spin text-[#FF00D4] mb-4" />
        <p className="text-xs font-mono uppercase tracking-wider text-white/50">
          Loading Workshop Attendance Records...
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* HEADER & METRICS */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center border-b border-white/10 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white/10 text-white/70">
              Access & Verification
            </span>
            <span className="flex items-center gap-1 text-[11px] font-mono text-emerald-400">
              <ShieldCheck className="h-3.5 w-3.5" />
              Real-time Sync
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-light tracking-tight text-white mt-1.5">
            Workshop Attendance Log
          </h2>
          <p className="text-xs text-white/50 mt-0.5 max-w-xl">
            Live verification of your check-in and check-out logs across all registered technical tracks at AWS Re:Invent Fest 2026.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchAttendance}
          disabled={loading}
          className="flex h-9 items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 text-xs font-medium text-white/80 hover:bg-white/10 hover:text-white transition disabled:opacity-50 self-start sm:self-auto"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
          <span>Refresh</span>
        </button>
      </div>

      {error && (
        <div className="flex items-center justify-between p-4 rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-300 text-xs">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
          <button
            type="button"
            onClick={fetchAttendance}
            className="font-mono text-[11px] underline hover:text-white"
          >
            Retry
          </button>
        </div>
      )}

      {/* KPI METRIC CARDS */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 block">
            Registered Sessions
          </span>
          <div className="mt-2 text-2xl font-light text-white sm:text-3xl">
            {stats.total}
          </div>
          <span className="text-[10px] text-white/40 mt-1 block">In your festival schedule</span>
        </div>

        <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4">
          <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400/80 block">
            Completed (Check-Out)
          </span>
          <div className="mt-2 text-2xl font-light text-emerald-300 sm:text-3xl">
            {stats.completed}
          </div>
          <span className="text-[10px] text-emerald-400/60 mt-1 block">Full session attendance</span>
        </div>

        <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-4">
          <span className="text-[10px] font-mono uppercase tracking-wider text-indigo-400/80 block">
            In Session (Checked In)
          </span>
          <div className="mt-2 text-2xl font-light text-indigo-300 sm:text-3xl">
            {stats.checkedIn}
          </div>
          <span className="text-[10px] text-indigo-400/60 mt-1 block">Awaiting exit check-out</span>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 block">
            Awaiting Entry
          </span>
          <div className="mt-2 text-2xl font-light text-white/70 sm:text-3xl">
            {stats.registered}
          </div>
          <span className="text-[10px] text-white/40 mt-1 block">Upcoming sessions</span>
        </div>
      </div>

      {/* FILTER TABS */}
      <div className="flex flex-wrap items-center gap-2 pt-2">
        <button
          type="button"
          onClick={() => setFilter("all")}
          className={`px-3 py-1.5 rounded-full text-xs font-medium transition ${
            filter === "all"
              ? "bg-white text-black"
              : "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white"
          }`}
        >
          All Sessions ({stats.total})
        </button>
        <button
          type="button"
          onClick={() => setFilter("completed")}
          className={`px-3 py-1.5 rounded-full text-xs font-medium transition ${
            filter === "completed"
              ? "bg-emerald-500 text-black font-semibold"
              : "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white"
          }`}
        >
          Completed ({stats.completed})
        </button>
        <button
          type="button"
          onClick={() => setFilter("checked_in")}
          className={`px-3 py-1.5 rounded-full text-xs font-medium transition ${
            filter === "checked_in"
              ? "bg-indigo-500 text-white font-semibold"
              : "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white"
          }`}
        >
          In Session ({stats.checkedIn})
        </button>
        <button
          type="button"
          onClick={() => setFilter("registered")}
          className={`px-3 py-1.5 rounded-full text-xs font-medium transition ${
            filter === "registered"
              ? "bg-white/20 text-white font-semibold"
              : "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white"
          }`}
        >
          Awaiting Entry ({stats.registered})
        </button>
      </div>

      {/* SESSIONS LIST */}
      {filteredWorkshops.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-10 text-center space-y-4">
          <BookOpen className="h-10 w-10 text-white/30 mx-auto" />
          <div className="max-w-md mx-auto space-y-1">
            <h3 className="text-base font-semibold text-white">
              {filter === "all"
                ? "No Registered Workshop Sessions"
                : `No Sessions with Status '${filter.replace("_", " ")}'`}
            </h3>
            <p className="text-xs text-white/45">
              {filter === "all"
                ? "Explore available workshops, reserve your track slots, and attend hands-on technical sessions at the fest."
                : "Try selecting a different filter above to view your complete attendance log."}
            </p>
          </div>
          {onSwitchToWorkshops && filter === "all" && (
            <button
              type="button"
              onClick={onSwitchToWorkshops}
              className="inline-flex items-center gap-2 rounded-full bg-[#FF00D4] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg hover:bg-[#ff22da] transition"
            >
              <span>Explore Workshops</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {filteredWorkshops.map((item) => {
            const isCompleted = item.status === "completed"
            const isCheckedIn = item.status === "checked_in"

            return (
              <div
                key={item.registration_id}
                className={`relative flex flex-col justify-between rounded-2xl border p-5 transition-all ${
                  isCompleted
                    ? "border-emerald-500/30 bg-emerald-950/10 shadow-[0_4px_20px_rgba(16,185,129,0.06)]"
                    : isCheckedIn
                    ? "border-indigo-500/40 bg-indigo-950/15 ring-1 ring-indigo-500/30 shadow-[0_4px_20px_rgba(99,102,241,0.08)]"
                    : "border-white/10 bg-white/[0.025] hover:border-white/20"
                }`}
              >
                <div>
                  {/* TRACK & STATUS BADGE */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-white/10 text-[#e7a9ff]">
                      {item.track}
                    </span>

                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider ${
                        isCompleted
                          ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                          : isCheckedIn
                          ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 animate-pulse"
                          : "bg-white/10 text-white/60 border border-white/10"
                      }`}
                    >
                      {isCompleted ? (
                        <>
                          <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                          <span>Attendance Completed</span>
                        </>
                      ) : isCheckedIn ? (
                        <>
                          <LogIn className="h-3 w-3 text-indigo-400" />
                          <span>In Session (Checked In)</span>
                        </>
                      ) : (
                        <>
                          <Clock className="h-3 w-3 text-white/50" />
                          <span>Awaiting Entry</span>
                        </>
                      )}
                    </span>
                  </div>

                  {/* WORKSHOP TITLE */}
                  <h3 className="mt-3 text-base font-medium text-white leading-snug">
                    {item.workshop_title}
                  </h3>

                  {item.instructor_name && (
                    <p className="mt-1 text-xs text-white/50 flex items-center gap-1.5">
                      <User className="h-3 w-3 text-white/40" />
                      <span>Speaker: {item.instructor_name}</span>
                    </p>
                  )}

                  {/* TIMING & VENUE METADATA */}
                  <div className="mt-4 space-y-2 border-t border-white/10 pt-3 text-xs text-white/60 font-mono">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-white/45">
                        <Calendar className="h-3.5 w-3.5 text-[#FF00D4]" /> Date
                      </span>
                      <span className="text-white/90">{item.date}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-white/45">
                        <Clock className="h-3.5 w-3.5 text-[#8B5CFF]" /> Scheduled Time
                      </span>
                      <span className="text-white/90">{item.start_time} - {item.end_time}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-white/45">
                        <Building2 className="h-3.5 w-3.5 text-cyan-400" /> Venue / Room
                      </span>
                      <span className="text-white/90 truncate max-w-[200px]">
                        {item.venue_name || "TBA"} {item.room ? `· Room ${item.room}` : ""}
                      </span>
                    </div>
                  </div>
                </div>

                {/* ATTENDANCE CHECK-IN / CHECK-OUT LOG TIMESTAMP STRIP */}
                <div className="mt-4 border-t border-white/10 pt-3">
                  <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
                    <div className="rounded-lg bg-black/30 p-2.5 border border-white/5">
                      <span className="text-[9px] uppercase tracking-wider text-white/40 block flex items-center gap-1">
                        <LogIn className="h-3 w-3 text-emerald-400" /> Entry Check-In
                      </span>
                      <span className={`mt-1 font-semibold block ${item.check_in_at ? "text-emerald-300" : "text-white/30"}`}>
                        {formatTime(item.check_in_at)}
                      </span>
                    </div>

                    <div className="rounded-lg bg-black/30 p-2.5 border border-white/5">
                      <span className="text-[9px] uppercase tracking-wider text-white/40 block flex items-center gap-1">
                        <LogOut className="h-3 w-3 text-indigo-400" /> Exit Check-Out
                      </span>
                      <span className={`mt-1 font-semibold block ${item.check_out_at ? "text-indigo-300" : "text-white/30"}`}>
                        {formatTime(item.check_out_at)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
