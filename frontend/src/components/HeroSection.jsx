import { Link } from 'react-router-dom'

export default function HeroSection() {
  return (
    <section className="hero-gradient relative overflow-hidden py-24 md:py-32">
      <div className="max-w-container-max mx-auto px-margin-desktop flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 space-y-stack-lg">
          <h1 className="font-display-lg text-display-lg text-primary max-w-2xl leading-tight">
            Build better habits, <br /><span className="text-secondary">one day at a time.</span>
          </h1>
          <p className="text-body-lg font-body-lg text-on-surface-variant max-w-lg">
            HabitHub is the minimalist companion for professionals seeking clarity. Track your progress with high-precision analytics and achieve psychological calm through consistent action.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Link to="/signup" className="px-8 py-4 bg-primary text-on-primary rounded-xl font-label-md text-label-md hover:opacity-90 transition-all shadow-lg active:scale-95">
              Get Started
            </Link>
            <Link to="/login" className="px-8 py-4 bg-white border border-outline-variant text-primary rounded-xl font-label-md text-label-md hover:bg-surface-container-low transition-all active:scale-95">
              Learn More
            </Link>
          </div>
        </div>
        <div className="flex-1 relative">
          <div className="relative z-10 rounded-3xl bg-white p-4 shadow-[0px_4px_20px_rgba(0,0,0,0.04)] border border-outline-variant/30 hover:-translate-y-1 transition-all duration-300">
            <img
              alt="Habit Dashboard"
              className="rounded-2xl w-full h-auto"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZkHvMZ5z-egGvIXyXYZt-e19phcX1LqnRhBxIjLKj26sktH4UIrgOa6E8dj-HRhvhFYja5Pi9_EzerA43PxTBb1O6SXaAkfSsz-QGpDUfV8XLdDfCl_uF7DPGXBJ-deVazBbXpOP-qWnlPm_Mlf3qK0qtOe4CdDeMWswHQSbE21irz4c0zcmHhL8nXZCg8g17h43vOB-PMMwPlVnF5NxOyG0ffzuWW97RyuYFrZukiOQ88LkVuygrcagWMAneR9QcGOTBx-Iqrhw"
            />
          </div>
          <div className="absolute -top-6 -right-6 w-32 h-32 bg-secondary/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-primary/5 rounded-full blur-3xl" />
        </div>
      </div>
    </section>
  )
}
