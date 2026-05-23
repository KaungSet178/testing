import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Login() {
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ email: '', password: '', remember: false })

  const updateField = (field, value) => setForm(prev => ({ ...prev, [field]: value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => setLoading(false), 1500)
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-margin-mobile md:p-margin-desktop bg-mesh-gradient relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-secondary blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="w-full max-w-[440px] z-10 pb-20">
        <div className="text-center mb-stack-lg animate-[fadeIn_0.6s_ease-out]">
          <div className="inline-flex items-center gap-2 mb-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center shadow-lg">
              <span className="material-symbols-outlined text-on-primary">hub</span>
            </div>
            <span className="text-headline-md font-headline-md font-bold text-primary">HabitHub</span>
          </div>
          <h1 className="text-headline-lg font-headline-lg text-primary tracking-tight">Welcome back</h1>
          <p className="text-body-md font-body-md text-on-surface-variant mt-2">Log in to track your progress and consistency.</p>
        </div>

        <div className="bg-surface-container-lowest shadow-[0px_4px_20px_rgba(0,0,0,0.04)] rounded-xl p-stack-lg animate-[slideUp_0.5s_ease-out]">
          <form className="space-y-stack-md" onSubmit={handleSubmit}>
            <div className="space-y-1">
              <label className="text-label-md font-label-md text-on-surface-variant block" htmlFor="email">Email Address</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]">mail</span>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={e => updateField('email', e.target.value)}
                  placeholder="name@company.com"
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-outline-variant bg-surface text-body-md focus:border-primary focus:ring-2 focus:ring-primary-fixed-dim outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="text-label-md font-label-md text-on-surface-variant" htmlFor="password">Password</label>
                <a className="text-label-sm font-label-sm text-primary hover:underline transition-all" href="#">Forgot password?</a>
              </div>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]">lock</span>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={form.password}
                  onChange={e => updateField('password', e.target.value)}
                  placeholder={'\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022'}
                  className="w-full pl-10 pr-12 py-3 rounded-lg border border-outline-variant bg-surface text-body-md focus:border-primary focus:ring-2 focus:ring-primary-fixed-dim outline-none transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-primary transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]">{showPassword ? 'visibility_off' : 'visibility'}</span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 py-1">
              <input
                id="remember"
                type="checkbox"
                checked={form.remember}
                onChange={e => updateField('remember', e.target.checked)}
                className="w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary-fixed-dim"
              />
              <label className="text-body-sm font-body-sm text-on-surface-variant" htmlFor="remember">Keep me logged in</label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-on-primary py-3.5 rounded-lg font-label-md text-label-md hover:bg-primary-container hover:text-on-primary-container transition-all active:scale-[0.98] duration-150 flex items-center justify-center gap-2 group"
            >
              {loading ? (
                <><span className="animate-spin material-symbols-outlined">progress_activity</span> Authenticating...</>
              ) : (
                <>Sign In <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span></>
              )}
            </button>
          </form>

          <div className="flex items-center gap-4 my-stack-lg">
            <div className="h-[1px] flex-1 bg-outline-variant" />
            <span className="text-label-sm font-label-sm text-outline uppercase tracking-widest">or</span>
            <div className="h-[1px] flex-1 bg-outline-variant" />
          </div>

          <div className="grid grid-cols-2 gap-stack-sm">
            <button className="flex items-center justify-center gap-2 py-3 border border-outline-variant rounded-lg hover:bg-surface-container-low transition-colors active:scale-95">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              <span className="text-label-sm font-label-sm">Google</span>
            </button>
            <button className="flex items-center justify-center gap-2 py-3 border border-outline-variant rounded-lg hover:bg-surface-container-low transition-colors active:scale-95">
              <span className="material-symbols-outlined text-[20px]">ios</span>
              <span className="text-label-sm font-label-sm">Apple</span>
            </button>
          </div>
        </div>

        <p className="text-center mt-stack-lg text-body-md font-body-md text-on-surface-variant">
          New to HabitHub?
          <Link className="text-primary font-bold hover:underline ml-1" to="/signup">Create an account</Link>
        </p>
      </div>

      <footer className="fixed bottom-0 w-full py-stack-md bg-surface-container-lowest/80 backdrop-blur-md border-t border-outline-variant">
        <div className="max-w-container-max mx-auto px-margin-desktop flex flex-col md:flex-row justify-between items-center gap-stack-sm">
          <p className="text-label-sm font-label-sm text-outline">&copy; 2024 HabitHub Productivity. All rights reserved.</p>
          <div className="flex gap-stack-md">
            <a className="text-label-sm font-label-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Privacy Policy</a>
            <a className="text-label-sm font-label-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Terms of Service</a>
            <a className="text-label-sm font-label-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Contact Support</a>
          </div>
        </div>
      </footer>
    </main>
  )
}
