export default function FeaturesSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-container-max mx-auto px-margin-desktop">
        <div className="text-center mb-16 space-y-4">
          <span className="text-secondary font-label-md text-label-md tracking-widest uppercase">
            The System
          </span>
          <h2 className="font-headline-lg text-headline-lg text-primary">
            Designed for clarity and consistency
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Feature 1: Habit Management */}
          <div className="md:col-span-7 bg-surface-container-low rounded-[2rem] p-stack-lg border border-outline-variant/20 hover:border-primary/20 transition-all group">
            <div className="flex flex-col h-full">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-6 shadow-[0px_4px_20px_rgba(0,0,0,0.04)] group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-primary">task_alt</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-primary mb-4">Habit Management</h3>
              <p className="text-on-surface-variant font-body-md text-body-md mb-8">
                Organize your daily routines with categorical precision. Our interface prioritizes focus, removing digital clutter so you can focus on the task at hand.
              </p>
              <div className="mt-auto bg-white/50 rounded-2xl p-4 overflow-hidden">
                <div className="flex items-center justify-between p-4 bg-white rounded-xl shadow-[0px_4px_20px_rgba(0,0,0,0.04)] mb-3 border-l-4 border-secondary">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full border-2 border-secondary flex items-center justify-center">
                      <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
                        check
                      </span>
                    </div>
                    <span className="font-body-md font-semibold">Morning Meditation</span>
                  </div>
                  <span className="text-label-sm font-label-sm text-outline">08:00 AM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Feature 2: Streak Tracking */}
          <div className="md:col-span-5 bg-primary text-on-primary rounded-[2rem] p-stack-lg flex flex-col justify-between overflow-hidden relative group">
            <div className="relative z-10">
              <div className="w-12 h-12 bg-on-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-on-primary/20 transition-all">
                <span className="material-symbols-outlined text-secondary-fixed">local_fire_department</span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-4">Streak Tracking</h3>
              <p className="text-on-primary-container font-body-md text-body-md">
                Momentum is your greatest asset. Visualize your consecutive days to build a chain you will never want to break.
              </p>
            </div>
            <div className="mt-8 flex gap-2">
              <div className="flex-1 h-20 bg-on-primary/5 rounded-lg flex flex-col items-center justify-center border border-on-primary/10">
                <span className="text-headline-md font-bold">14</span>
                <span className="text-label-sm">Days</span>
              </div>
              <div className="flex-1 h-20 bg-secondary rounded-lg flex flex-col items-center justify-center shadow-lg">
                <span className="text-headline-md font-bold text-on-secondary">28</span>
                <span className="text-label-sm text-on-secondary">Record</span>
              </div>
              <div className="flex-1 h-20 bg-on-primary/5 rounded-lg flex flex-col items-center justify-center border border-on-primary/10">
                <span className="text-headline-md font-bold">92%</span>
                <span className="text-label-sm">Score</span>
              </div>
            </div>
          </div>

          {/* Feature 3: Weekly Analytics */}
          <div className="md:col-span-5 bg-surface-container rounded-[2rem] p-stack-lg border border-outline-variant/20 group">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-6 shadow-[0px_4px_20px_rgba(0,0,0,0.04)] group-hover:rotate-12 transition-transform">
              <span className="material-symbols-outlined text-primary">analytics</span>
            </div>
            <h3 className="font-headline-md text-headline-md text-primary mb-4">Weekly Analytics</h3>
            <p className="text-on-surface-variant font-body-md text-body-md mb-6">
              Review your performance with sophisticated data visualizations that highlight trends and identify potential bottlenecks.
            </p>
            <div className="flex items-end gap-2 h-24 px-4">
              <div className="flex-1 bg-primary/10 rounded-t-lg h-1/2" />
              <div className="flex-1 bg-primary/10 rounded-t-lg h-3/4" />
              <div className="flex-1 bg-primary/10 rounded-t-lg h-1/3" />
              <div className="flex-1 bg-secondary rounded-t-lg h-full" />
              <div className="flex-1 bg-primary/10 rounded-t-lg h-2/3" />
              <div className="flex-1 bg-primary/10 rounded-t-lg h-1/2" />
              <div className="flex-1 bg-primary/10 rounded-t-lg h-4/5" />
            </div>
          </div>

          {/* Feature 4: Progress Visualization */}
          <div className="md:col-span-7 bg-secondary-container text-on-secondary-fixed-variant rounded-[2rem] p-stack-lg flex items-center gap-8 group">
            <div className="flex-1">
              <div className="w-12 h-12 bg-on-secondary-container/10 rounded-xl flex items-center justify-center mb-6 group-hover:-translate-y-1 transition-transform">
                <span className="material-symbols-outlined">query_stats</span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-4">Progress Visualization</h3>
              <p className="font-body-md text-body-md opacity-80">
                See the bigger picture. Our progress rings provide immediate feedback on your daily goals, keeping you motivated through visual satisfaction.
              </p>
            </div>
            <div className="hidden md:block relative w-32 h-32 flex-shrink-0">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 128 128">
                <circle
                  className="opacity-10"
                  cx="64" cy="64" r="58"
                  fill="transparent"
                  stroke="currentColor"
                  strokeWidth="8"
                />
                <circle
                  className="text-on-secondary-container"
                  cx="64" cy="64" r="58"
                  fill="transparent"
                  stroke="currentColor"
                  strokeDasharray="364"
                  strokeDashoffset="90"
                  strokeLinecap="round"
                  strokeWidth="8"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center font-headline-md font-bold">
                75%
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
