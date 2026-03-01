import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useImpact } from '../context/ImpactContext'

const GOAL_2035 = 75

function Dashboard() {
  const {
    totalPetDiverted,
    ppClosuresVerified,
    collectionRate,
    impactPoints,
    userLocation,
    pledgeToEvent,
    eventPledgeAmount,
  } = useImpact()

  const progressPercent = Math.min(100, (collectionRate / GOAL_2035) * 100)

  const showTuscaloosaEvent = userLocation === 'Tuscaloosa, AL'

  return (
    <div className="space-y-6">
      {/* Header with Impact Points */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-charcoal-light uppercase tracking-wider">
            Coca-Cola Impact
          </p>
          <h1 className="text-xl font-bold text-charcoal mt-0.5">
            Executive Dashboard
          </h1>
        </div>
        <div className="bg-[#F40009] text-white px-4 py-2 rounded-xl">
          <p className="text-[10px] uppercase tracking-wider opacity-90">Points</p>
          <p className="text-xl font-bold">{impactPoints}</p>
        </div>
      </div>

      {/* KPI Cards with progress bars */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid gap-4"
      >
        <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
          <p className="text-xs font-medium text-charcoal-light uppercase tracking-wider mb-2">
            Total Polyethylene Terephthalate Diverted
          </p>
          <p className="text-2xl font-bold text-charcoal">
            {totalPetDiverted.toLocaleString()}
            <span className="text-base font-normal text-charcoal-light ml-1">kg</span>
          </p>
          <div className="mt-3 h-2 bg-gray-100 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(100, (totalPetDiverted / 5000) * 100)}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="h-full bg-[#F40009] rounded-full"
            />
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
          <p className="text-xs font-medium text-charcoal-light uppercase tracking-wider mb-2">
            Polypropylene Closures Verified
          </p>
          <p className="text-2xl font-bold text-charcoal">
            {ppClosuresVerified.toLocaleString()}
          </p>
          <div className="mt-3 h-2 bg-gray-100 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(100, (ppClosuresVerified / 3000) * 100)}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="h-full bg-[#F40009] rounded-full"
            />
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
          <p className="text-xs font-medium text-charcoal-light uppercase tracking-wider mb-2">
            Collection Rate vs. 2035 Goal ({GOAL_2035}%)
          </p>
          <div className="flex items-baseline gap-2">
            <p className="text-2xl font-bold text-charcoal">
              {collectionRate.toFixed(1)}%
            </p>
            <span className="text-sm text-charcoal-light">/ {GOAL_2035}%</span>
          </div>
          <div className="mt-3 h-2 bg-gray-100 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="h-full bg-[#F40009] rounded-full"
            />
          </div>
          <p className="text-xs text-charcoal-light mt-2">
            {(GOAL_2035 - collectionRate).toFixed(1)}% to target
          </p>
        </div>
      </motion.div>

      {/* Local Featured Event - Tuscaloosa */}
      {showTuscaloosaEvent && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="border-2 border-[#F40009]/20 rounded-2xl p-5 bg-[#F40009]/5"
        >
          <p className="text-xs font-medium text-[#F40009] uppercase tracking-wider mb-1">
            Local Event • {userLocation}
          </p>
          <h3 className="font-bold text-charcoal text-lg">
            Tuscaloosa River Cleanup
          </h3>
          <p className="text-sm text-charcoal-light mt-1">
            Pledge your Impact Points to fund this community event. Every point supports the circular economy.
          </p>
          <div className="mt-4 space-y-2">
            {eventPledgeAmount > 0 && (
              <p className="text-sm font-medium text-[#F40009]">
                You&apos;ve pledged {eventPledgeAmount} points
              </p>
            )}
            <button
              onClick={() => pledgeToEvent(50)}
              disabled={impactPoints < 50}
              className="w-full py-3 bg-[#F40009] text-white font-semibold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#d90008] transition-colors"
            >
              Pledge 50 Points
            </button>
          </div>
        </motion.div>
      )}

      {/* CTA */}
      <Link
        to="/scan"
        className="block w-full py-4 px-6 bg-[#F40009] text-white font-semibold rounded-xl text-center hover:bg-[#d90008] transition-colors"
      >
        Scan to Earn Points
      </Link>
    </div>
  )
}

export default Dashboard
