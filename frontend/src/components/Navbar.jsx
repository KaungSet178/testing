import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface h-20 flex items-center">
      <div className="flex justify-between items-center w-full px-margin-desktop max-w-container-max mx-auto h-20">
        <div className="flex items-center gap-stack-lg">
          <span className="text-headline-md font-headline-md font-bold text-primary">HabitHub</span>
          <nav className="hidden md:flex items-center gap-8">
            <Link className="text-primary font-bold border-b-2 border-primary pb-1 font-label-md text-label-md" to="/dashboard">
              Dashboard
            </Link>
            <Link className="text-on-surface-variant pb-1 font-label-md text-label-md hover:text-primary transition-colors duration-200" to="/analysis">
              Analysis
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/login" className="px-6 py-2 rounded-lg font-label-md text-label-md text-primary hover:bg-surface-container-high transition-all active:scale-95 duration-100">
            Login
          </Link>
          <Link to="/signup" className="px-6 py-2 bg-primary text-on-primary rounded-lg font-label-md text-label-md hover:opacity-90 transition-all active:scale-95 duration-100">
            Signup
          </Link>
        </div>
      </div>
    </header>
  )
}
