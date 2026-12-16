import { useState } from 'react'
import { rooms } from '../data/rooms'
import RoomCard from '../components/RoomCard'

function todayPlus(days) {
  const d = new Date()
  d.setDate(d.getDate() + days)
  return d.toISOString().slice(0, 10)
}

export default function HomePage() {
  const [checkIn, setCheckIn] = useState(todayPlus(7))
  const [checkOut, setCheckOut] = useState(todayPlus(8))
  const [guests, setGuests] = useState(2)
  const [filterView, setFilterView] = useState(false)
  const [filterAirConditioning, setFilterAirConditioning] = useState(false)
  const [filterWorkspace, setFilterWorkspace] = useState(false)

  const filteredRooms = rooms.filter((room) => {
    if (room.maxGuests < guests) return false
    if (filterView && !room.view) return false
    if (filterAirConditioning && !room.hasAirConditioning) return false
    if (filterWorkspace && !room.hasWorkspace) return false
    return true
  })

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=2000&q=80"
            alt="Paris"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/20" />
        </div>
        <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
          <p className="text-sm uppercase tracking-[0.3em] text-gold">Paris · 1er arrondissement</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight text-white sm:text-6xl">
            Votre séjour à Paris commence ici.
          </h1>
          <p className="mt-4 max-w-xl text-lg text-white/80">
            Une sélection de chambres et suites raffinées, à deux pas de la place Vendôme.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              const el = document.getElementById('rooms')
              el?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="mt-10 w-full max-w-3xl rounded-2xl bg-white p-3 shadow-xl"
          >
            <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto_auto]">
              <label className="flex flex-col rounded-lg px-4 py-2 hover:bg-cream">
                <span className="text-xs font-medium text-slate-500">Arrivée</span>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="bg-transparent text-sm text-ink focus:outline-none"
                />
              </label>
              <label className="flex flex-col rounded-lg px-4 py-2 hover:bg-cream">
                <span className="text-xs font-medium text-slate-500">Départ</span>
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  min={checkIn}
                  className="bg-transparent text-sm text-ink focus:outline-none"
                />
              </label>
              <label className="flex flex-col rounded-lg px-4 py-2 hover:bg-cream">
                <span className="text-xs font-medium text-slate-500">Voyageurs</span>
                <select
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="bg-transparent text-sm text-ink focus:outline-none"
                >
                  {[1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>
                      {n} personne{n > 1 ? 's' : ''}
                    </option>
                  ))}
                </select>
              </label>
              <button
                type="submit"
                className="rounded-lg bg-ink px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
              >
                Rechercher
              </button>
            </div>

            <div className="mt-3 border-t border-slate-100 px-4 pt-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                Filtres avancés
              </p>
              <div className="mt-2 flex flex-wrap gap-4">
                <label className="flex cursor-pointer items-center gap-2 text-sm text-ink">
                  <input
                    type="checkbox"
                    checked={filterView}
                    onChange={(e) => setFilterView(e.target.checked)}
                    className="accent-ink h-4 w-4 rounded"
                  />
                  Vue
                </label>
                <label className="flex cursor-pointer items-center gap-2 text-sm text-ink">
                  <input
                    type="checkbox"
                    checked={filterAirConditioning}
                    onChange={(e) => setFilterAirConditioning(e.target.checked)}
                    className="accent-ink h-4 w-4 rounded"
                  />
                  Climatisation
                </label>
                <label className="flex cursor-pointer items-center gap-2 text-sm text-ink">
                  <input
                    type="checkbox"
                    checked={filterWorkspace}
                    onChange={(e) => setFilterWorkspace(e.target.checked)}
                    className="accent-ink h-4 w-4 rounded"
                  />
                  Espace travail
                </label>
              </div>
            </div>
          </form>
        </div>
      </section>

      <section id="rooms" className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-gold">Nos chambres</p>
            <h2 className="mt-2 text-3xl font-semibold text-ink">
              {filteredRooms.length} chambre{filteredRooms.length !== 1 ? 's' : ''} disponible{filteredRooms.length !== 1 ? 's' : ''}
            </h2>
          </div>
          <p className="hidden text-sm text-slate-500 sm:block">
            Tarifs pour {guests} voyageur{guests > 1 ? 's' : ''} · 1 nuit
          </p>
        </div>

        {filteredRooms.length === 0 ? (
          <p className="mt-16 text-center text-slate-500">
            Aucune chambre ne correspond à vos critères
          </p>
        ) : (
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredRooms.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>
        )}
      </section>
    </>
  )
}
