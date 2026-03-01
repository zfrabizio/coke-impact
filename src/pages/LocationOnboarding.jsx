import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

function LocationOnboarding({ onGrant }) {
  const [showPrompt, setShowPrompt] = useState(false)
  const [permission, setPermission] = useState('prompt') // 'prompt' | 'granted' | 'denied'

  useEffect(() => {
    const timer = setTimeout(() => setShowPrompt(true), 400)
    return () => clearTimeout(timer)
  }, [])

  const handleAllow = () => {
    setPermission('granted')
    onGrant(true)
  }

  const handleDeny = () => {
    setPermission('denied')
    onGrant(false)
  }

  return (
    <div className="min-h-screen flex flex-col max-w-[448px] mx-auto bg-white">
      <div className="flex-1 flex flex-col justify-center px-6 py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="text-center"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#F40009]/10 mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#F40009" className="w-8 h-8">
              <path fillRule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-charcoal">
            Enable Location Services
          </h2>
          <p className="text-charcoal-light text-sm mt-3 max-w-[300px] mx-auto">
            Unlock local community events and recycling initiatives near you. Your location helps us personalize your impact.
          </p>
        </motion.div>

        {showPrompt && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-10 p-5 rounded-2xl border-2 border-gray-200 bg-gray-50"
          >
            <p className="text-sm font-medium text-charcoal mb-1">
              Allow Coca-Cola Impact to access your location?
            </p>
            <p className="text-xs text-charcoal-light mb-4">
              Simulated browser location request
            </p>
            <div className="flex gap-3">
              <button
                onClick={handleDeny}
                className="flex-1 py-3 border border-gray-300 text-charcoal font-medium rounded-xl hover:bg-gray-100 transition-colors"
              >
                Block
              </button>
              <button
                onClick={handleAllow}
                className="flex-1 py-3 bg-[#F40009] text-white font-semibold rounded-xl hover:bg-[#d90008] transition-colors"
              >
                Allow
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default LocationOnboarding
