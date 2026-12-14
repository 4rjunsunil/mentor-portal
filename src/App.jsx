import { useEffect, useMemo, useState } from 'react'
import { mentors } from './data/mentors'

function Icon({ name, className = 'h-5 w-5' }) {
  const paths = {
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
    close: <><path d="M18 6 6 18M6 6l12 12" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
  }

  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

function MentorCard({ mentor, onView }) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg">
      <div className="flex items-start justify-between gap-4">
        <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-sm font-bold ${mentor.accent}`}>
          {mentor.initials}
        </div>
        <span className="mt-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
          Available
        </span>
      </div>
      <div className="mt-5">
        <h3 className="text-lg font-bold text-slate-950">{mentor.name}</h3>
        <p className="mt-1 text-sm font-medium text-slate-600">{mentor.role}</p>
        <p className="mt-0.5 text-sm text-slate-500">{mentor.company}</p>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {mentor.expertise.map((item) => (
          <span key={item} className="rounded-md bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600">
            {item}
          </span>
        ))}
      </div>
      <p className="mt-4 line-clamp-3 text-sm leading-6 text-slate-600">{mentor.bio}</p>
      <button
        type="button"
        onClick={() => onView(mentor)}
        className="mt-auto flex w-full items-center justify-between border-t border-slate-100 pt-5 text-sm font-bold text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
      >
        View profile
        <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </button>
    </article>
  )
}

function BookingModal({ mentor, onClose }) {
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const submitSession = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const nextErrors = {}
    for (const field of ['name', 'email', 'date', 'time', 'topic']) {
      if (!String(data.get(field) || '').trim()) nextErrors[field] = 'This field is required.'
    }
    if (data.get('email') && !String(data.get('email')).includes('@')) {
      nextErrors.email = 'Enter a valid email address.'
    }
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) setSubmitted(true)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 p-0 backdrop-blur-sm sm:items-center sm:p-6" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section role="dialog" aria-modal="true" aria-labelledby="booking-title" className="max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-white sm:max-w-xl sm:rounded-3xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">Session request</p>
            <h2 id="booking-title" className="mt-1 text-xl font-bold text-slate-950">{submitted ? 'Request ready' : `Book with ${mentor.name}`}</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close booking form" className="rounded-full p-2 text-slate-500 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500">
            <Icon name="close" />
          </button>
        </div>

        {submitted ? (
          <div className="px-6 py-10 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg>
            </div>
            <h3 className="mt-5 text-2xl font-bold text-slate-950">Request submitted</h3>
            
            <button type="button" onClick={onClose} className="mt-7 rounded-xl bg-slate-950 px-5 py-3 text-sm font-bold text-white hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2">
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={submitSession} noValidate className="grid gap-5 px-6 py-6">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-bold text-slate-700">
                Student name
                <input name="name" className="mt-2 w-full rounded-xl border border-slate-300 px-3.5 py-3 font-normal outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" placeholder="Your name" />
                {errors.name && <span className="mt-1 block text-xs font-medium text-rose-600">{errors.name}</span>}
              </label>
              <label className="text-sm font-bold text-slate-700">
                Email
                <input name="email" type="email" className="mt-2 w-full rounded-xl border border-slate-300 px-3.5 py-3 font-normal outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" placeholder="you@example.com" />
                {errors.email && <span className="mt-1 block text-xs font-medium text-rose-600">{errors.email}</span>}
              </label>
              <label className="text-sm font-bold text-slate-700">
                Preferred date
                <input name="date" type="date" className="mt-2 w-full rounded-xl border border-slate-300 px-3.5 py-3 font-normal outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
                {errors.date && <span className="mt-1 block text-xs font-medium text-rose-600">{errors.date}</span>}
              </label>
              <label className="text-sm font-bold text-slate-700">
                Preferred time
                <input name="time" type="time" className="mt-2 w-full rounded-xl border border-slate-300 px-3.5 py-3 font-normal outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
                {errors.time && <span className="mt-1 block text-xs font-medium text-rose-600">{errors.time}</span>}
              </label>
            </div>
            <label className="text-sm font-bold text-slate-700">
              What would you like to discuss?
              <textarea name="topic" rows="4" className="mt-2 w-full resize-none rounded-xl border border-slate-300 px-3.5 py-3 font-normal outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" placeholder="Share your goals and questions..." />
              {errors.topic && <span className="mt-1 block text-xs font-medium text-rose-600">{errors.topic}</span>}
            </label>
            <button type="submit" className="rounded-xl bg-slate-950 px-5 py-3.5 text-sm font-bold text-white hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2">
              Submit request
            </button>
          </form>
        )}
      </section>
    </div>
  )
}

function ProfileModal({ mentor, onClose, onRequest }) {
  useEffect(() => {
    const handleKeyDown = (event) => event.key === 'Escape' && onClose()
    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-slate-950/50 p-0 backdrop-blur-sm sm:items-center sm:p-6" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section role="dialog" aria-modal="true" aria-labelledby="profile-title" className="max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-white sm:max-w-2xl sm:rounded-3xl">
        <div className="relative p-6 sm:p-8">
          <button type="button" onClick={onClose} aria-label="Close mentor profile" className="absolute right-5 top-5 rounded-full p-2 text-slate-500 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500">
            <Icon name="close" />
          </button>
          <div className="flex flex-col gap-5 pr-10 sm:flex-row sm:items-center">
            <div className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-full text-xl font-bold ${mentor.accent}`}>
              {mentor.initials}
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">Grad Careers mentor</p>
              <h2 id="profile-title" className="mt-1 text-3xl font-bold text-slate-950">{mentor.name}</h2>
              <p className="mt-1 text-sm font-semibold text-slate-600">{mentor.role} at {mentor.company}</p>
            </div>
          </div>
          <div className="mt-7 grid gap-6 border-t border-slate-100 pt-6 sm:grid-cols-[1fr_220px]">
            <div>
              <h3 className="text-sm font-bold text-slate-950">About</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">{mentor.bio} They offer practical, encouraging guidance tailored to each student's goals and experience.</p>
              <h3 className="mt-6 text-sm font-bold text-slate-950">Areas of expertise</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {mentor.expertise.map((item) => (
                  <span key={item} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700">{item}</span>
                ))}
              </div>
            </div>
            <aside className="rounded-2xl bg-slate-50 p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">University</p>
              <p className="mt-2 text-sm font-bold text-slate-900">{mentor.university}</p>
              <p className="mt-5 text-xs font-bold uppercase tracking-wider text-slate-500">Format</p>
              <p className="mt-2 text-sm font-bold text-slate-900">30-minute video session</p>
            </aside>
          </div>
          <button type="button" onClick={() => onRequest(mentor)} className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3.5 text-sm font-bold text-white hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2">
            Request a session
            <Icon name="arrow" className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  )
}

export default function App() {
  const [search, setSearch] = useState('')
  const [expertise, setExpertise] = useState('All expertise')
  const [university, setUniversity] = useState('All universities')
  const [selectedMentor, setSelectedMentor] = useState(null)
  const [bookingMentor, setBookingMentor] = useState(null)

  const expertiseOptions = useMemo(() => ['All expertise', ...new Set(mentors.flatMap((mentor) => mentor.expertise))], [])
  const universityOptions = useMemo(() => ['All universities', ...new Set(mentors.map((mentor) => mentor.university))], [])

  const filteredMentors = useMemo(() => {
    const query = search.toLowerCase().trim()
    return mentors.filter((mentor) => {
      const searchable = [mentor.name, mentor.role, mentor.company, mentor.university, mentor.bio, ...mentor.expertise].join(' ').toLowerCase()
      const matchesSearch = !query || searchable.includes(query)
      const matchesExpertise = expertise === 'All expertise' || mentor.expertise.includes(expertise)
      const matchesUniversity = university === 'All universities' || mentor.university === university
      return matchesSearch && matchesExpertise && matchesUniversity
    })
  }, [search, expertise, university])

  const resetFilters = () => {
    setSearch('')
    setExpertise('All expertise')
    setUniversity('All universities')
  }

  const openBooking = (mentor) => {
    setSelectedMentor(null)
    setBookingMentor(mentor)
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#" className="flex items-center gap-3 text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500" aria-label="Grad Careers Mentor Portal home">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-950 text-sm font-bold text-white">GC</span>
            <span>
              <span className="block text-sm font-bold">Grad Careers</span>
              <span className="block text-xs font-medium text-slate-500">Mentor Portal</span>
            </span>
          </a>
          
        </div>
      </header>

      <main>
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">Mentorship network</p>
            
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
              Connect with experienced professionals who can share practical guidance, honest perspective, and career advice.
            </p>
            <div className="mt-8 grid gap-3 lg:grid-cols-[minmax(260px,1fr)_210px_210px_auto]">
              <label className="relative block">
                <span className="sr-only">Search mentors</span>
                <Icon name="search" className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input value={search} onChange={(event) => setSearch(event.target.value)} className="h-12 w-full rounded-xl border border-slate-300 bg-white pl-11 pr-4 text-sm outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" placeholder="Search name, role, or skill" />
              </label>
              <label>
                <span className="sr-only">Filter by expertise</span>
                <select value={expertise} onChange={(event) => setExpertise(event.target.value)} className="h-12 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-700 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100">
                  {expertiseOptions.map((option) => <option key={option}>{option}</option>)}
                </select>
              </label>
              <label>
                <span className="sr-only">Filter by university</span>
                <select value={university} onChange={(event) => setUniversity(event.target.value)} className="h-12 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-700 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100">
                  {universityOptions.map((option) => <option key={option}>{option}</option>)}
                </select>
              </label>
              <button type="button" onClick={resetFilters} className="h-12 rounded-xl border border-slate-300 px-4 text-sm font-bold text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500">
                Reset
              </button>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10">
          <div className="mb-5 flex items-end justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-950">Available mentors</h2>
              <p className="mt-1 text-sm text-slate-500" aria-live="polite">
                {filteredMentors.length} {filteredMentors.length === 1 ? 'mentor' : 'mentors'} found
              </p>
            </div>
          </div>

          {filteredMentors.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredMentors.map((mentor) => (
                <MentorCard key={mentor.id} mentor={mentor} onView={setSelectedMentor} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                <Icon name="users" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-950">No mentors found</h3>
              <p className="mt-2 text-sm text-slate-500">Try a different search or clear your filters.</p>
              <button type="button" onClick={resetFilters} className="mt-5 rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-bold text-white hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2">
                Clear filters
              </button>
            </div>
          )}
        </section>
      </main>

      {selectedMentor && (
        <ProfileModal mentor={selectedMentor} onClose={() => setSelectedMentor(null)} onRequest={openBooking} />
      )}
      {bookingMentor && (
        <BookingModal mentor={bookingMentor} onClose={() => setBookingMentor(null)} />
      )}
    </div>
  )
}
