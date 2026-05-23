import { Link } from 'react-router-dom'

export default function DashboardNavbar({ active = 'dashboard' }) {
  return (
    <header className="bg-surface sticky top-0 z-50">
      <nav className="flex justify-between items-center w-full px-margin-desktop max-w-container-max mx-auto h-20">
        <div className="flex items-center gap-stack-lg">
          <span className="text-headline-md font-headline-md font-bold text-primary">HabitHub</span>
          <div className="hidden md:flex items-center gap-stack-md">
            <Link
              className={`pb-1 font-label-md text-label-md transition-colors duration-200 ${
                active === 'dashboard'
                  ? 'text-primary font-bold border-b-2 border-primary'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
              to="/dashboard"
            >
              Dashboard
            </Link>
            <Link
              className={`pb-1 font-label-md text-label-md transition-colors duration-200 ${
                active === 'analysis'
                  ? 'text-primary font-bold border-b-2 border-primary'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
              to="/analysis"
            >
              Analysis
            </Link>
          </div>
        </div>
        <div className="flex items-center gap-stack-md">
          <button className="hidden md:flex items-center gap-2 px-4 py-2 text-on-surface-variant font-label-md text-label-md hover:text-primary transition-colors">
            <span className="material-symbols-outlined" style={{ fontSize: 20 }}>search</span>
            Search
          </button>
          <div className="flex items-center gap-3">
            <img
              alt="User avatar"
              className="w-10 h-10 rounded-full border-2 border-primary-container object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4XYtxhFmwanYXn_et9U98loZ1ZkDufhAPR0LC8mgc5bh4yrVC8fnN3Vl1a6qP3xj4YEyN1o4Eszk_gzFv4ELHJLc7R7pU5QQMpAKyXpD9nNbnr7utJ-Cw4cgKsyUA4ai97Jnk-x9tvB3Ex-b8QxZ0ZUWEHsZXA3icnldLKZhjEKdOdDUXTROwoQ94LXn4ry1JKWfsws4q_VwviHZRo2WxuIo61QT0NTrezS1-2gu0iITMcWl5AMvKdZeUqzbBJcquKfeF_K2P6Lw"
            />
            <span className="material-symbols-outlined text-on-surface-variant cursor-pointer">expand_more</span>
          </div>
        </div>
      </nav>
    </header>
  )
}
