import { Outlet, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { HomeIcon, ScanIcon, RewardsIcon, MissionIcon } from './NavIcons'

const navItems = [
  { to: '/', label: 'Home', icon: HomeIcon },
  { to: '/scan', label: 'Scan', icon: ScanIcon },
  { to: '/rewards', label: 'Rewards', icon: RewardsIcon },
  { to: '/mission', label: 'Mission', icon: MissionIcon },
]

const pageVariants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
}

function Layout() {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-white flex flex-col max-w-[448px] mx-auto shadow-xl relative">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-gray-100">
        <div className="px-4 py-3 flex items-center justify-between">
          <h1 className="text-base font-bold text-charcoal tracking-tight">
            Coca-Cola Impact
          </h1>
        </div>
      </header>
      {/* Main content - mobile-first with safe area */}
      <main className="flex-1 w-full px-4 py-6 pb-28 overflow-x-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="min-h-[60vh]"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom nav - fixed at bottom */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 max-w-[448px] mx-auto z-50">
        <div className="flex justify-around py-2 px-2">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex flex-col items-center py-2 px-3 rounded-xl transition-all duration-200 min-w-[64px] ${
                  isActive
                    ? 'text-[#F40009]'
                    : 'text-charcoal-light hover:text-charcoal'
                }`
              }
            >
              <Icon className={`w-6 h-6 mb-1`} />
              <span className="text-[11px] font-medium">{label}</span>
            </NavLink>
          ))}
        </div>
        <div className="h-[env(safe-area-inset-bottom)] min-h-[8px]" />
      </nav>
    </div>
  )
}

export default Layout
