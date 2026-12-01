"use client"

import { useEffect, useState, useMemo } from "react"
import {
  GraduationCap,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  AlertCircle,
  ArrowRightLeft,
  X,
  Loader2,
  Search,
  Check,
  Mic2,
  ChevronDown,
  ChevronUp
} from "lucide-react"
import type { Workshop, WorkshopRegistration } from "@/types/workshop"
import type { AuthUser } from "@/types/auth"

interface WorkshopTabProps {
  user: AuthUser
}

export function WorkshopTab({ user }: WorkshopTabProps) {
  const [workshops, setWorkshops] = useState<Workshop[]>([])
  const [myRegistrations, setMyRegistrations] = useState<WorkshopRegistration[]>([])
  const [loading, setLoading] = useState(true)

  // Filters
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTrack, setSelectedTrack] = useState("all")
  const [selectedDate, setSelectedDate] = useState("all")
  const [expandedDescriptions, setExpandedDescriptions] = useState<Record<string, boolean>>({})

  // Action states
  const [registeringSlotId, setRegisteringSlotId] = useState<string | null>(null)
  const [cancellingRegId, setCancellingRegId] = useState<string | null>(null)

  // Change modal
  const [changeModalOpen, setChangeModalOpen] = useState(false)
  const [changingReg, setChangingReg] = useState<WorkshopRegistration | null>(null)
  const [targetWorkshopId, setTargetWorkshopId] = useState<string>("")
  const [targetSlotId, setTargetSlotId] = useState<string>("")
  const [changingLoading, setChangingLoading] = useState(false)

  // Toast
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null)

  function showMessage(type: "success" | "error", text: string) {
    setFeedback({ type, text })
    setTimeout(() => setFeedback(null), 5000)
  }

  async function loadData() {
    try {
      setLoading(true)
      const [wRes, rRes] = await Promise.all([
        fetch("/api/workshops"),
        fetch("/api/workshops/registrations")
      ])

      if (wRes.ok) {
        const wData = await wRes.json()
        setWorkshops(Array.isArray(wData) ? wData : [])
      }

      if (rRes.ok) {
        const rData = await rRes.json()
        setMyRegistrations(Array.isArray(rData) ? rData : [])
      }
    } catch {
      showMessage("error", "Failed to load workshops. Please refresh the page.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  // Map of daily registration counts (max 2/day constraint)
  const dailyRegCounts = useMemo(() => {
    const counts: Record<string, number> = {}
    myRegistrations.forEach((r) => {
      counts[r.date] = (counts[r.date] || 0) + 1
    })
    return counts
  }, [myRegistrations])

  // Unique festival dates detected across all workshops
  const festivalDates = useMemo(() => {
    const dates = new Set<string>()
    workshops.forEach((w) => w.slots.forEach((s) => dates.add(s.date)))
    const arr = Array.from(dates).sort()
    return arr.length > 0 ? arr : ["2026-12-02", "2026-12-03", "2026-12-04"]
  }, [workshops])

  // Unique tracks for filter
  const availableTracks = useMemo(() => {
    const tracks = new Set<string>()
    workshops.forEach((w) => tracks.add(w.track))
    return Array.from(tracks)
  }, [workshops])

  // Reversed & filtered workshops
  const filteredWorkshops = useMemo(() => {
    const q = searchQuery.toLowerCase().trim()
    return [...workshops].reverse().filter((w) => {
      const matchesSearch =
        q === "" ||
        w.title.toLowerCase().includes(q) ||
        w.track.toLowerCase().includes(q) ||
        w.instructor_name.toLowerCase().includes(q) ||
        (w.speaker && w.speaker.full_name.toLowerCase().includes(q)) ||
        (w.speaker && w.speaker.company?.toLowerCase().includes(q)) ||
        (w.venue && w.venue.name.toLowerCase().includes(q)) ||
        w.slots.some((s) => s.venue_name.toLowerCase().includes(q)) ||
        w.tags.some((t) => t.toLowerCase().includes(q))

      const matchesTrack = selectedTrack === "all" || w.track === selectedTrack
      const matchesDate = selectedDate === "all" || w.slots.some((s) => s.date === selectedDate)

      return matchesSearch && matchesTrack && matchesDate
    })
  }, [workshops, searchQuery, selectedTrack, selectedDate])

  // Register
  async function handleRegister(workshopId: string, slotId: string, slotDate: string) {
    if (user.is_blocked) {
      showMessage("error", `Account suspended: ${user.blocked_reason || "Registration restricted."}`)
      return
    }

    const currentDayCount = dailyRegCounts[slotDate] || 0
    if (currentDayCount >= 2) {
      showMessage("error", `Daily limit reached: Maximum 2 workshops allowed on ${slotDate}.`)
      return
    }

    try {
      setRegisteringSlotId(slotId)
      const res = await fetch("/api/workshops/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ workshop_id: workshopId, slot_id: slotId })
      })

      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.detail || data.message || "Registration failed")
      }

      showMessage("success", `Registered for "${data.workshop_title || "Workshop"}"!`)
      await loadData()
    } catch (err) {
      showMessage("error", err instanceof Error ? err.message : "Error registering for workshop")
    } finally {
      setRegisteringSlotId(null)
    }
  }

  // Cancel
  async function handleCancel(registrationId: string, workshopTitle: string) {
    if (!confirm(`Cancel registration for "${workshopTitle}"? Your spot will be released immediately.`)) {
      return
    }

    try {
      setCancellingRegId(registrationId)
      const res = await fetch(`/api/workshops/registrations/${registrationId}`, {
        method: "DELETE"
      })

      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.detail || data.message || "Cancellation failed")
      }

      showMessage("success", "Cancelled registration. Spot released.")
      await loadData()
    } catch (err) {
      showMessage("error", err instanceof Error ? err.message : "Error cancelling registration")
    } finally {
      setCancellingRegId(null)
    }
  }

  // Change slot modal
  function openChangeModal(reg: WorkshopRegistration) {
    setChangingReg(reg)
    setTargetWorkshopId(reg.workshop_id)
    setTargetSlotId(reg.slot_id)
    setChangeModalOpen(true)
  }

  async function handleConfirmChange() {
    if (!changingReg || !targetWorkshopId || !targetSlotId) return

    if (targetWorkshopId === changingReg.workshop_id && targetSlotId === changingReg.slot_id) {
      setChangeModalOpen(false)
      return
    }

    try {
      setChangingLoading(true)
      const res = await fetch(`/api/workshops/registrations/${changingReg.id}/change`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          new_workshop_id: targetWorkshopId,
          new_slot_id: targetSlotId
        })
      })

      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.detail || data.message || "Failed to switch registration")
      }

      showMessage("success", `Switched to "${data.workshop_title}" on ${data.date}!`)
      setChangeModalOpen(false)
      await loadData()
    } catch (err) {
      showMessage("error", err instanceof Error ? err.message : "Error switching workshop")
    } finally {
      setChangingLoading(false)
    }
  }

  const selectedTargetWorkshop = useMemo(() => {
    return workshops.find((w) => w.id === targetWorkshopId) || null
  }, [workshops, targetWorkshopId])

  const toggleDescription = (id: string) => {
    setExpandedDescriptions((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div className="space-y-6">
      {/* Feedback banner */}
      {feedback && (
        <div
          className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs ${
            feedback.type === "success"
              ? "border-emerald-500/30 bg-emerald-950/60 text-emerald-200"
              : "border-rose-500/30 bg-rose-950/60 text-rose-200"
          }`}
        >
          <div className="flex items-center gap-2">
            {feedback.type === "success" ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
            )}
            <span className="font-medium">{feedback.text}</span>
          </div>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="p-0.5 text-white/50 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Summary Bar */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-5 md:flex-row md:items-center">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-white">
            Workshop Registration
          </h2>
          <p className="mt-1 text-xs text-white/55">
            Select a date &amp; venue slot below to reserve your seat. You can book up to{" "}
            <strong className="text-white/85">2 workshops per day</strong>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {festivalDates.map((dateStr, idx) => {
            const count = dailyRegCounts[dateStr] || 0
            return (
              <div
                key={dateStr}
                className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-white/75"
              >
                <span className="text-white/50">Day {idx + 1} ({dateStr.slice(5)}): </span>
                <span className="font-mono font-semibold text-white">{count}/2</span>
              </div>
            )
          })}
        </div>
      </div>

      {/* My Registered Workshops */}
      {myRegistrations.length > 0 && (
        <section className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-white/60">
            My Registered Workshops ({myRegistrations.length})
          </h3>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {myRegistrations.map((reg) => (
              <div
                key={reg.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-white/12 bg-white/[0.03] p-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-white/50">{reg.track}</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                      <Check className="h-3 w-3" /> Confirmed
                    </span>
                  </div>

                  <h4 className="text-sm font-semibold text-white">{reg.workshop_title}</h4>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-0.5 text-xs text-white/65">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-white/40" />
                      {reg.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-white/40" />
                      {reg.start_time} – {reg.end_time}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-white/40" />
                      {reg.venue_name} {reg.room ? `(${reg.room})` : ""}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-white/[0.08] pt-3">
                  <button
                    type="button"
                    onClick={() => openChangeModal(reg)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white/85 transition hover:bg-white/[0.09]"
                  >
                    <ArrowRightLeft className="h-3.5 w-3.5" />
                    Switch Slot
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCancel(reg.id, reg.workshop_title)}
                    disabled={cancellingRegId === reg.id}
                    className="flex items-center gap-1 px-2 py-1 text-xs text-white/45 transition hover:text-rose-400"
                  >
                    {cancellingRegId === reg.id ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      "Cancel"
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Search & Filters */}
      <div className="flex flex-col items-stretch gap-2.5 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/40" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by workshop title, speaker, or venue..."
            className="w-full rounded-xl border border-white/12 bg-white/[0.03] py-2.5 pl-9 pr-3 text-xs text-white placeholder-white/40 outline-none focus:border-white/30"
          />
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <select
            value={selectedTrack}
            onChange={(e) => setSelectedTrack(e.target.value)}
            className="rounded-xl border border-white/12 bg-[#0d0c12] px-3 py-2.5 text-xs text-white outline-none focus:border-white/30"
          >
            <option value="all">All Tracks ({availableTracks.length})</option>
            {availableTracks.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          <select
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="rounded-xl border border-white/12 bg-[#0d0c12] px-3 py-2.5 text-xs text-white outline-none focus:border-white/30"
          >
            <option value="all">All Dates ({festivalDates.length})</option>
            {festivalDates.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Workshop Catalog (Reversed Order) */}
      {loading ? (
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] py-14 text-center">
          <Loader2 className="mx-auto mb-2 h-5 w-5 animate-spin text-white/60" />
          <p className="text-xs text-white/45">Loading workshops...</p>
        </div>
      ) : filteredWorkshops.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/10 bg-white/[0.015] py-12 text-center">
          <GraduationCap className="mx-auto mb-2 h-7 w-7 text-white/25" />
          <p className="text-xs font-medium text-white/70">No workshops match your filters</p>
          <p className="mt-1 text-[11px] text-white/40">
            Try clearing your search query or selecting all dates.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredWorkshops.map((w) => {
            const userRegForThisWorkshop = myRegistrations.find((r) => r.workshop_id === w.id)
            const isDescExpanded = !!expandedDescriptions[w.id]
            const isLongDesc = (w.description || "").length > 180

            return (
              <article
                key={w.id}
                className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025]"
              >
                <div className="space-y-2.5 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-white/55">
                      <span className="font-medium text-white/80">{w.track}</span>
                      <span>·</span>
                      <span>{w.level}</span>
                      <span>·</span>
                      <span>{w.duration_minutes} mins</span>
                      {w.allowed_roles && w.allowed_roles.length > 0 && (
                        <>
                          <span>·</span>
                          <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-medium uppercase text-white/80">
                            Team Only ({w.allowed_roles.join(" / ")})
                          </span>
                        </>
                      )}
                    </div>

                    {userRegForThisWorkshop && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                        <Check className="h-3 w-3" /> Registered
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-semibold leading-snug text-white">
                    {w.title}
                  </h3>

                  <div className="flex items-center gap-2 text-xs text-white/65">
                    <Mic2 className="h-3.5 w-3.5 shrink-0 text-white/40" />
                    <span className="font-medium text-white/85">
                      {w.speaker?.full_name || w.instructor_name}
                    </span>
                    {(w.speaker?.designation || w.speaker?.company) && (
                      <span className="truncate text-[11px] text-white/45">
                        — {w.speaker.designation}{" "}
                        {w.speaker.company ? `(${w.speaker.company})` : ""}
                      </span>
                    )}
                  </div>

                  {w.description && (
                    <div className="text-xs leading-relaxed text-white/55">
                      <p className={isDescExpanded ? "" : "line-clamp-2"}>{w.description}</p>
                      {isLongDesc && (
                        <button
                          type="button"
                          onClick={() => toggleDescription(w.id)}
                          className="mt-1 inline-flex items-center gap-0.5 text-[11px] font-medium text-white/75 hover:text-white"
                        >
                          {isDescExpanded ? (
                            <>
                              Show less <ChevronUp className="h-3 w-3" />
                            </>
                          ) : (
                            <>
                              Read more <ChevronDown className="h-3 w-3" />
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  )}

                  {w.prerequisites.length > 0 && (
                    <p className="pt-0.5 text-[11px] text-white/45">
                      <span className="font-medium text-white/60">Prerequisites:</span>{" "}
                      {w.prerequisites.join(", ")}
                    </p>
                  )}
                </div>

                {/* Clean Slot List */}
                <div className="border-t border-white/[0.08] bg-black/25 px-5 py-4">
                  {w.slots.length === 0 ? (
                    <p className="text-xs italic text-white/40">
                      Slots for this workshop will be scheduled shortly.
                    </p>
                  ) : (
                    <div className="divide-y divide-white/[0.07]">
                      {w.slots.map((slot) => {
                        const isRegisteredHere = userRegForThisWorkshop?.slot_id === slot.slot_id
                        const isFull = slot.available_spots <= 0
                        const dayCount = dailyRegCounts[slot.date] || 0
                        const isDailyLimitReached = dayCount >= 2 && !isRegisteredHere
                        const isRegistering = registeringSlotId === slot.slot_id

                        return (
                          <div
                            key={slot.slot_id}
                            className="flex flex-col justify-between gap-3 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                          >
                            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs">
                              <span className="flex items-center gap-1.5 font-medium text-white">
                                <Calendar className="h-3.5 w-3.5 text-white/45" />
                                {slot.date}
                              </span>
                              <span className="flex items-center gap-1.5 font-mono text-white/70">
                                <Clock className="h-3.5 w-3.5 text-white/40" />
                                {slot.start_time} – {slot.end_time}
                              </span>
                              <span className="flex items-center gap-1.5 text-white/70">
                                <MapPin className="h-3.5 w-3.5 text-white/40" />
                                {slot.venue_name}
                              </span>
                            </div>

                            <div className="flex items-center justify-between gap-4 sm:justify-end">
                              <span
                                className={`font-mono text-[11px] ${
                                  isRegisteredHere
                                    ? "text-emerald-300"
                                    : isFull
                                    ? "text-rose-400"
                                    : "text-white/50"
                                }`}
                              >
                                {isRegisteredHere
                                  ? "Your Seat"
                                  : isFull
                                  ? "Full"
                                  : `${slot.available_spots} open`}
                              </span>

                              {isRegisteredHere ? (
                                <span className="inline-flex h-8 items-center gap-1 rounded-lg border border-emerald-500/30 bg-emerald-500/15 px-3.5 text-xs font-medium text-emerald-300">
                                  <Check className="h-3.5 w-3.5" />
                                  Registered
                                </span>
                              ) : isFull ? (
                                <button
                                  type="button"
                                  disabled
                                  className="h-8 cursor-not-allowed rounded-lg border border-white/10 bg-white/[0.03] px-4 text-xs text-white/35"
                                >
                                  Full
                                </button>
                              ) : isDailyLimitReached ? (
                                <button
                                  type="button"
                                  disabled
                                  title={`Daily limit reached: 2 workshops registered on ${slot.date}`}
                                  className="h-8 cursor-not-allowed rounded-lg border border-white/10 bg-white/[0.03] px-3.5 text-xs text-white/45"
                                >
                                  Day Limit (2/2)
                                </button>
                              ) : userRegForThisWorkshop ? (
                                <button
                                  type="button"
                                  onClick={() => handleRegister(w.id, slot.slot_id, slot.date)}
                                  disabled={isRegistering}
                                  className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-white/20 bg-white/[0.06] px-4 text-xs font-medium text-white transition hover:bg-white/[0.14]"
                                >
                                  {isRegistering ? (
                                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                  ) : (
                                    "Switch Slot"
                                  )}
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => handleRegister(w.id, slot.slot_id, slot.date)}
                                  disabled={isRegistering}
                                  className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg bg-white px-4 text-xs font-semibold text-black transition hover:bg-white/90 disabled:opacity-50"
                                >
                                  {isRegistering ? (
                                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                  ) : (
                                    "Register"
                                  )}
                                </button>
                              )}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      )}

      {/* Modal: Switch Workshop Seat */}
      {changeModalOpen && changingReg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs">
          <div className="relative w-full max-w-md space-y-4 rounded-2xl border border-white/12 bg-[#0d0c12] p-5 text-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
                <ArrowRightLeft className="h-4 w-4 text-white/60" />
                Switch Workshop Seat
              </h3>
              <button
                type="button"
                onClick={() => setChangeModalOpen(false)}
                className="p-1 text-white/40 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-xs">
              <span className="text-[10px] font-semibold uppercase text-white/45">
                Current Seat
              </span>
              <p className="mt-0.5 truncate font-semibold text-white">
                {changingReg.workshop_title}
              </p>
              <p className="mt-0.5 text-[11px] text-white/60">
                {changingReg.date} · {changingReg.start_time}–{changingReg.end_time} (
                {changingReg.venue_name})
              </p>
            </div>

            <div className="space-y-1.5 text-xs">
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-white/55">
                1. Target Workshop
              </label>
              <select
                value={targetWorkshopId}
                onChange={(e) => {
                  const nextWId = e.target.value
                  setTargetWorkshopId(nextWId)
                  const targetW = workshops.find((w) => w.id === nextWId)
                  if (targetW && targetW.slots.length > 0) {
                    setTargetSlotId(targetW.slots[0].slot_id)
                  }
                }}
                className="w-full rounded-xl border border-white/12 bg-[#14121b] px-3 py-2 text-xs text-white outline-none focus:border-white/30"
              >
                {[...workshops].reverse().map((w) => (
                  <option key={w.id} value={w.id}>
                    [{w.track}] {w.title}
                  </option>
                ))}
              </select>
            </div>

            {selectedTargetWorkshop && (
              <div className="space-y-1.5 text-xs">
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-white/55">
                  2. Available Slot
                </label>
                <div className="max-h-44 space-y-1.5 overflow-y-auto pr-1">
                  {selectedTargetWorkshop.slots.map((slot) => {
                    const isCurrent =
                      targetWorkshopId === changingReg.workshop_id &&
                      slot.slot_id === changingReg.slot_id
                    const isEmpty = slot.available_spots > 0 || isCurrent
                    const isSelected = targetSlotId === slot.slot_id

                    return (
                      <button
                        key={slot.slot_id}
                        type="button"
                        disabled={!isEmpty}
                        onClick={() => setTargetSlotId(slot.slot_id)}
                        className={`flex w-full items-center justify-between rounded-xl border p-2.5 text-left text-xs transition ${
                          isSelected
                            ? "border-white bg-white/10"
                            : !isEmpty
                            ? "cursor-not-allowed border-white/5 bg-white/[0.01] opacity-40"
                            : "border-white/10 bg-white/[0.02] hover:bg-white/[0.06]"
                        }`}
                      >
                        <div>
                          <div className="font-medium text-white">
                            {slot.date} · {slot.start_time}–{slot.end_time}
                          </div>
                          <div className="text-[11px] text-white/50">{slot.venue_name}</div>
                        </div>

                        <div className="text-right font-mono text-[10px]">
                          {isCurrent ? (
                            <span className="font-semibold text-emerald-400">Current</span>
                          ) : !isEmpty ? (
                            <span className="text-rose-400">Full</span>
                          ) : (
                            <span className="text-white/70">{slot.available_spots} open</span>
                          )}
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            <div className="flex items-center justify-end gap-2 border-t border-white/10 pt-3">
              <button
                type="button"
                onClick={() => setChangeModalOpen(false)}
                className="px-3.5 py-1.5 text-xs font-medium text-white/60 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmChange}
                disabled={changingLoading || !targetSlotId}
                className="inline-flex items-center gap-1 rounded-xl bg-white px-4 py-1.5 text-xs font-semibold text-black transition hover:bg-white/90 disabled:opacity-50"
              >
                {changingLoading ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  "Confirm Switch"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
