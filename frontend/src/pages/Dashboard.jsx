import { useState } from 'react'
import DashboardNavbar from '../components/DashboardNavbar'
import Footer from '../components/Footer'
import HabitCard from '../components/HabitCard'
import AddHabitModal from '../components/AddHabitModal'

const habits = [
  { id: 1, title: 'Morning Meditation', description: '10 minutes session at 7:00 AM', icon: 'self_improvement', streak: 14 },
  { id: 2, title: 'Read 20 Pages', description: 'Focus on professional development', icon: 'menu_book', streak: 8 },
  { id: 3, title: 'Morning Workout', description: '30 mins strength training', icon: 'fitness_center', streak: 21, defaultCompleted: true },
  { id: 4, title: 'Hydration Goal', description: 'Drink 2.5L water daily', icon: 'water_drop', streak: 45 },
]

const weekDays = [
  { day: 'M', height: '60%', completed: true },
  { day: 'T', height: '40%', completed: true },
  { day: 'W', height: '90%', completed: true },
  { day: 'T', height: '75%', completed: true },
  { day: 'F', height: '100%', completed: true },
  { day: 'S', height: '20%', completed: false },
  { day: 'S', height: '10%', completed: false },
]

export default function Dashboard() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <div className="bg-surface text-on-surface font-body-md min-h-screen">
      <DashboardNavbar active="dashboard" />
      <main className="max-w-container-max mx-auto px-margin-desktop py-stack-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-stack-md mb-12">
          <div>
            <h1 className="text-display-lg font-display-lg text-primary mb-2">Good morning, Alex</h1>
            <p className="text-body-lg font-body-lg text-on-surface-variant">Stay consistent and reach your goals.</p>
          </div>
          <button
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-2 bg-primary text-on-primary px-6 py-3 rounded-lg font-label-md text-label-md hover:opacity-90 active:scale-95 duration-100 shadow-lg"
          >
            <span className="material-symbols-outlined">add</span>
            Add Habit
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter mb-12">
          <div className="md:col-span-8 bg-surface-container-lowest shadow-[0px_4px_20px_rgba(0,0,0,0.04)] rounded-xl p-stack-lg border border-outline-variant/30">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-headline-md font-headline-md text-primary">Weekly Momentum</h2>
              <span className="text-label-sm font-label-sm text-secondary font-bold px-3 py-1 bg-secondary-container rounded-full">
                85% Completion
              </span>
            </div>
            <div className="flex justify-between items-end h-32 gap-2">
              {weekDays.map((d) => (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className={`w-full rounded-t-sm ${d.completed ? 'bg-secondary' : 'bg-outline-variant'}`}
                    style={{ height: d.height }}
                  />
                  <span className="text-label-sm font-label-sm text-outline">{d.day}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="md:col-span-4 bg-primary text-on-primary rounded-xl p-stack-lg flex flex-col justify-between shadow-lg relative overflow-hidden">
            <div className="relative z-10">
              <p className="text-label-md font-label-md opacity-80 uppercase tracking-widest mb-1">Focus Area</p>
              <h3 className="text-headline-md font-headline-md">Mindfulness</h3>
            </div>
            <div className="relative z-10 mt-4">
              <div className="text-display-lg font-display-lg mb-1">14</div>
              <p className="text-body-md font-body-md opacity-80">Day Streak</p>
            </div>
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-on-primary-container/20 rounded-full blur-3xl" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {habits.map((h) => (
            <HabitCard key={h.id} {...h} />
          ))}
          <button
            onClick={() => setModalOpen(true)}
            className="bg-surface-container-low border-2 border-dashed border-outline-variant rounded-xl p-stack-lg flex flex-col items-center justify-center gap-4 hover:border-primary hover:bg-surface-container transition-all group min-h-[250px]"
          >
            <div className="w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center text-outline group-hover:text-primary group-hover:scale-110 transition-all">
              <span className="material-symbols-outlined">add</span>
            </div>
            <span className="text-label-md font-label-md text-outline group-hover:text-primary uppercase tracking-wider">
              Create New Habit
            </span>
          </button>
        </div>
      </main>
      <Footer />
      <AddHabitModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  )
}
