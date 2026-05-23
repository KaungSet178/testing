import { useEffect, useRef } from 'react'

export default function AddHabitModal({ open, onClose }) {
  const contentRef = useRef(null)

  useEffect(() => {
    if (open && contentRef.current) {
      requestAnimationFrame(() => contentRef.current.classList.remove('scale-95'))
    }
  }, [open])

  const handleClose = () => {
    if (contentRef.current) contentRef.current.classList.add('scale-95')
    setTimeout(onClose, 150)
  }

  if (!open) return null

  return (
    <div
      className="fixed inset-0 bg-primary/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
      onClick={(e) => { if (e.target === e.currentTarget) handleClose() }}
    >
      <div
        ref={contentRef}
        className="bg-surface rounded-xl max-w-md w-full p-stack-lg shadow-2xl scale-95 transition-transform duration-200"
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-headline-md font-headline-md text-primary">New Habit</h2>
          <button className="text-outline hover:text-on-surface" onClick={handleClose}>
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        <form className="space-y-stack-md" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-label-md font-label-md text-on-surface-variant mb-2">Habit Name</label>
            <input
              className="w-full px-4 py-3 rounded-lg border border-outline-variant focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
              placeholder="e.g. Read for 30 minutes"
              type="text"
            />
          </div>
          <div>
            <label className="block text-label-md font-label-md text-on-surface-variant mb-2">Frequency</label>
            <select className="w-full px-4 py-3 rounded-lg border border-outline-variant focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all appearance-none">
              <option>Daily</option>
              <option>Weekly</option>
              <option>Custom</option>
            </select>
          </div>
          <div className="pt-4 flex gap-3">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 px-4 py-3 border border-outline-variant text-on-surface-variant rounded-lg font-label-md hover:bg-surface-container-low transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-3 bg-primary text-on-primary rounded-lg font-label-md hover:opacity-90 transition-opacity"
            >
              Save Habit
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
