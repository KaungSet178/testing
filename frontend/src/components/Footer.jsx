export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant">
      <div className="w-full py-stack-lg px-margin-desktop max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-center gap-stack-md">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="text-label-md font-label-md font-bold text-primary">HabitHub</span>
          <p className="text-on-surface-variant font-body-sm text-body-sm">
            &copy; 2024 HabitHub Productivity. All rights reserved.
          </p>
        </div>
        <nav className="flex flex-wrap justify-center gap-8">
          <a className="text-on-surface-variant font-label-sm text-label-sm hover:text-primary hover:underline transition-all duration-200 opacity-80 hover:opacity-100" href="#">
            Privacy Policy
          </a>
          <a className="text-on-surface-variant font-label-sm text-label-sm hover:text-primary hover:underline transition-all duration-200 opacity-80 hover:opacity-100" href="#">
            Terms of Service
          </a>
          <a className="text-on-surface-variant font-label-sm text-label-sm hover:text-primary hover:underline transition-all duration-200 opacity-80 hover:opacity-100" href="#">
            Contact Support
          </a>
        </nav>
      </div>
    </footer>
  )
}
