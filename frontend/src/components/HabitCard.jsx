import { useState } from 'react'

export default function HabitCard({ title, description, icon, streak, defaultCompleted = false }) {
  const [completed, setCompleted] = useState(defaultCompleted)

  return (
    <div className={`bg-surface-container-lowest shadow-[0px_4px_20px_rgba(0,0,0,0.04)] rounded-xl p-stack-lg border transition-all group ${
      completed ? 'border-secondary' : 'border-outline-variant/20 hover:border-secondary'
    }`}>
      <div className="flex justify-between items-start mb-stack-md">
        <div className={`p-3 rounded-lg ${
          completed ? 'bg-secondary-container text-secondary' : 'bg-primary-container/10 text-primary'
        }`}>
          <span className="material-symbols-outlined">{icon}</span>
        </div>
        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="p-1 text-outline hover:text-primary transition-colors">
            <span className="material-symbols-outlined" style={{ fontSize: 20 }}>edit</span>
          </button>
          <button className="p-1 text-outline hover:text-error transition-colors">
            <span className="material-symbols-outlined" style={{ fontSize: 20 }}>delete</span>
          </button>
        </div>
      </div>
      <h3 className="text-headline-md font-headline-md text-primary mb-1">{title}</h3>
      <p className="text-body-sm font-body-sm text-on-surface-variant mb-6">{description}</p>
      <div className="flex justify-between items-center pt-6 border-t border-outline-variant/10">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
            local_fire_department
          </span>
          <span className="text-label-md font-label-md text-on-surface font-bold">{streak} Days</span>
        </div>
        <button
          onClick={() => setCompleted(!completed)}
          className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-300 active:scale-90 ${
            completed
              ? 'bg-secondary border-secondary shadow-sm'
              : 'border-outline-variant hover:border-secondary'
          }`}
        >
          <span className={`material-symbols-outlined transition-all ${
            completed ? 'text-on-secondary opacity-100' : 'text-outline opacity-0'
          }`}>
            check
          </span>
        </button>
      </div>
    </div>
  )
}
