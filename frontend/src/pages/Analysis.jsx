import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from 'recharts'
import DashboardNavbar from '../components/DashboardNavbar'
import Footer from '../components/Footer'

const weeklyData = [
  { day: 'MON', value: 65 },
  { day: 'TUE', value: 80 },
  { day: 'WED', value: 45 },
  { day: 'THU', value: 95 },
  { day: 'FRI', value: 70 },
  { day: 'SAT', value: 30 },
  { day: 'SUN', value: 40 },
]

const habitRows = [
  { name: 'Morning Workout', icon: 'fitness_center', consistency: '92%', trend: 'up', iconBg: 'bg-secondary-container/30', iconColor: 'text-on-secondary-container' },
  { name: 'Deep Reading', icon: 'menu_book', consistency: '78%', trend: 'down', iconBg: 'bg-primary-container/30', iconColor: 'text-on-primary-container' },
  { name: 'Meditation', icon: 'self_improvement', consistency: '85%', trend: 'flat', iconBg: 'bg-tertiary-fixed/30', iconColor: 'text-on-tertiary-fixed-variant' },
]

function TrendIcon({ trend }) {
  if (trend === 'up') return <span className="material-symbols-outlined text-secondary">trending_up</span>
  if (trend === 'down') return <span className="material-symbols-outlined text-error">trending_down</span>
  return <span className="material-symbols-outlined text-outline">horizontal_rule</span>
}

export default function Analysis() {
  return (
    <div className="bg-background text-on-surface font-body-md min-h-screen flex flex-col">
      <DashboardNavbar active="analysis" />
      <main className="flex-1 w-full max-w-container-max mx-auto px-margin-desktop py-stack-lg">
        <section className="mb-stack-lg">
          <h1 className="text-headline-lg font-headline-lg text-primary mb-1">Consistency Analysis</h1>
          <p className="text-body-lg font-body-lg text-on-surface-variant">Track your progress over time.</p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          <div className="md:col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter mb-4">
            <div className="bg-surface-container-lowest p-stack-lg rounded-xl shadow-[0px_4px_20px_rgba(0,0,0,0.04)] border border-outline-variant/30 flex flex-col gap-2">
              <span className="text-label-md font-label-md text-on-surface-variant uppercase tracking-wider">Current Week</span>
              <div className="flex items-end gap-2">
                <span className="text-display-lg font-display-lg text-primary">84%</span>
                <span className="text-secondary font-label-md text-label-md pb-2 flex items-center">
                  <span className="material-symbols-outlined text-sm">trending_up</span> 12%
                </span>
              </div>
              <div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden mt-2">
                <div className="bg-secondary h-full rounded-full" style={{ width: '84%' }} />
              </div>
            </div>
            <div className="bg-surface-container-lowest p-stack-lg rounded-xl shadow-[0px_4px_20px_rgba(0,0,0,0.04)] border border-outline-variant/30 flex flex-col gap-2">
              <span className="text-label-md font-label-md text-on-surface-variant uppercase tracking-wider">Previous Week</span>
              <div className="flex items-end gap-2">
                <span className="text-display-lg font-display-lg text-on-surface-variant">72%</span>
              </div>
              <div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden mt-2">
                <div className="bg-on-surface-variant/40 h-full rounded-full" style={{ width: '72%' }} />
              </div>
            </div>
            <div className="bg-surface-container-lowest p-stack-lg rounded-xl shadow-[0px_4px_20px_rgba(0,0,0,0.04)] border border-outline-variant/30 flex flex-col gap-2">
              <span className="text-label-md font-label-md text-on-surface-variant uppercase tracking-wider">Habits Completed</span>
              <div className="flex items-end gap-2">
                <span className="text-display-lg font-display-lg text-primary">124</span>
              </div>
              <p className="text-body-sm font-body-sm text-on-surface-variant">Across 8 active habits</p>
            </div>
            <div className="bg-surface-container-lowest p-stack-lg rounded-xl shadow-[0px_4px_20px_rgba(0,0,0,0.04)] border border-outline-variant/30 flex flex-col gap-2">
              <span className="text-label-md font-label-md text-on-surface-variant uppercase tracking-wider">Top Category</span>
              <div className="flex items-end gap-2">
                <span className="text-display-lg font-display-lg text-tertiary">Health</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="inline-block w-2 h-2 rounded-full bg-tertiary" />
                <span className="text-body-sm font-body-sm text-on-surface-variant">98% Success Rate</span>
              </div>
            </div>
          </div>

          <section className="md:col-span-8 bg-surface-container-lowest p-stack-lg rounded-xl shadow-[0px_4px_20px_rgba(0,0,0,0.04)] border border-outline-variant/30">
            <div className="flex justify-between items-center mb-stack-lg">
              <h2 className="text-headline-md font-headline-md text-primary">Weekly Completion Counts</h2>
              <div className="flex gap-2">
                <span className="flex items-center gap-1 text-label-sm font-label-sm text-on-surface-variant">
                  <span className="w-3 h-3 rounded-full bg-primary" /> Completion
                </span>
              </div>
            </div>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }} barCategoryGap="30%">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e7e8e9" vertical={false} />
                  <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#43474d' }} axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Bar
                    dataKey="value"
                    fill="#16334a"
                    radius={[4, 4, 0, 0]}
                    animationDuration={800}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          <section className="md:col-span-4 flex flex-col gap-gutter">
            <div className="bg-primary rounded-xl p-stack-lg text-on-primary shadow-xl flex flex-col justify-between h-full relative overflow-hidden">
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/5 rounded-full blur-3xl" />
              <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-white/5 rounded-full blur-3xl" />
              <div className="relative z-10">
                <div className="bg-white/10 w-12 h-12 rounded-full flex items-center justify-center mb-stack-lg">
                  <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
                </div>
                <h3 className="text-headline-md font-headline-md mb-2">Longest Streak</h3>
                <p className="text-on-primary-container opacity-90 font-body-md text-body-md">You&apos;re in the top 5% of users globally.</p>
              </div>
              <div className="relative z-10 mt-10">
                <span className="text-[64px] leading-none font-bold block mb-2">42 Days</span>
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full border-2 border-primary overflow-hidden">
                      <img
                        alt="User avatar"
                        className="w-full h-full object-cover"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKsS5dRS57eh6yCwS4G93ANvX4wTYmMg7xSRopa_f-GdScAU2chnq0pgHnFK0xCDgK30Lf6q_ApB-lEKxiZUnnBn4pql6Am2c9lxYsIs8c87u2LJLiKxj0fotv1qQmERqyHE6pJcruJ8cxEiDKpZGg0eFwfDBcnZrYw9rylPP06U0WbsfvHer1Qeg1h9imSK1x9aQI02dsxs_0eXtfHDZDHI_2xIqrVMjGa-oDTNNKQ9s3twyZGpGPlXxtknh6R_-OVq5WgYQEKwE"
                      />
                    </div>
                    <div className="w-8 h-8 rounded-full border-2 border-primary overflow-hidden">
                      <img
                        alt="User avatar"
                        className="w-full h-full object-cover"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-8Ir0xYIu0e6F6D2uLgp5VC8cQFkTkWC4Mvx3o8PlK6unaGoJ9KTGXXDoC0XBVrPc1cUc3dPWZ820ErDhrOc7D5-CqgUTMQ9Uw_rE8fDv6NnnGsxRJP3-ESfclh3zEij_5krxXOamnR7CLoirwNrkIlA-EharQgPnC_6wdNtpOQHjeZ5GYRbB65EWD-ZQ8crMhTY7GFZH6V7Ro7o5mFcoGzq8wVAbOt8vlzYdzDo1zT-qZhN_K1D3Y9Dc7Gm5Kd73UXejpA71Bf4"
                      />
                    </div>
                  </div>
                  <span className="text-label-sm font-label-sm text-on-primary-container">+ 4k others</span>
                </div>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-stack-lg rounded-xl shadow-[0px_4px_20px_rgba(0,0,0,0.04)] border border-outline-variant/30">
              <div className="flex items-center gap-3 mb-2">
                <span className="material-symbols-outlined text-secondary">local_fire_department</span>
                <h4 className="text-label-md font-label-md text-on-surface">Current Streak</h4>
              </div>
              <p className="text-headline-md font-headline-md text-primary">12 Days</p>
              <p className="text-body-sm font-body-sm text-on-surface-variant mt-1">Keep it going! Your next milestone is 15 days.</p>
            </div>
          </section>
        </div>

        <section className="mt-gutter grid grid-cols-1 md:grid-cols-12 gap-gutter">
          <div className="md:col-span-12">
            <h3 className="text-headline-md font-headline-md text-primary mb-stack-md">Habit Deep Dive</h3>
          </div>
          <div className="md:col-span-7 bg-surface-container-lowest p-stack-lg rounded-xl shadow-[0px_4px_20px_rgba(0,0,0,0.04)] border border-outline-variant/30">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-outline-variant/20">
                  <th className="pb-4 text-label-sm font-label-sm text-on-surface-variant uppercase tracking-wider">Habit</th>
                  <th className="pb-4 text-label-sm font-label-sm text-on-surface-variant uppercase tracking-wider">Consistency</th>
                  <th className="pb-4 text-label-sm font-label-sm text-on-surface-variant uppercase tracking-wider">Trend</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10">
                {habitRows.map((row) => (
                  <tr key={row.name}>
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg ${row.iconBg} flex items-center justify-center ${row.iconColor}`}>
                          <span className="material-symbols-outlined text-xl">{row.icon}</span>
                        </div>
                        <span className="font-body-md text-body-md text-on-surface">{row.name}</span>
                      </div>
                    </td>
                    <td className="py-4 font-body-md text-body-md">{row.consistency}</td>
                    <td className="py-4">
                      <TrendIcon trend={row.trend} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="md:col-span-5 flex flex-col gap-gutter">
            <div className="bg-surface-container-low p-stack-lg rounded-xl border border-outline-variant/20">
              <h4 className="text-label-md text-label-md text-primary mb-2">Productivity Insight</h4>
              <p className="text-body-md font-body-md text-on-surface-variant leading-relaxed">
                You are most consistent on <span className="font-bold text-primary">Thursdays</span>. Your completion rate drops by 20% during weekends. Consider setting lighter goals for Saturdays and Sundays to maintain your momentum.
              </p>
              <button className="mt-4 text-primary font-label-md text-label-md flex items-center gap-1 hover:underline">
                Adjust Weekend Goals <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
            <div className="flex-1 rounded-xl overflow-hidden relative min-h-[160px]">
              <img
                alt="Consistency Motivation"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZ51KeGjYjqXEqoZyAJRrs7FCIrq3QUKYzGRJrHIQqUXNDR0UJ_64HXHofdnE7beY1s8n63GLlHFDceCFg-zE4YDPrbRwCwwog4QWpXmzEh438qoSc7xFDqLnZ3CxjDA6ldCsKjjC28Lt0jNd_1kXoyND01bbwPCiPacc3R0gA2Fq_U8Uqh50TILfd4kzSciK_qFlrwU9SURg8pQDFJs4qHMnxb4dPr0NOGb2f2INDQ9LP6tTfnzbpKUlAtVZJ-MWBJBpMizJGIA8"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent flex items-end p-stack-lg">
                <p className="text-on-primary font-headline-md text-headline-md italic">&ldquo;Consistency is the signature of mastery.&rdquo;</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
