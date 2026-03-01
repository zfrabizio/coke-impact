import { useState, useRef, useCallback } from 'react'
import Webcam from 'react-webcam'
import { motion, AnimatePresence } from 'framer-motion'
import { useImpact } from '../context/ImpactContext'

const STATES = {
  IDLE: 'idle',
  ANALYZING: 'analyzing',
  SUCCESS: 'success',
}

const SCAN_POINTS = 50

function Scan() {
  const [state, setState] = useState(STATES.IDLE)
  const [error, setError] = useState(null)
  const webcamRef = useRef(null)
  const { addPoints, addPetDiverted, addPpClosure, addToAuditLog, updateCollectionRate, collectionRate } = useImpact()

  const handleStartScan = useCallback(async () => {
    setError(null)
    setState(STATES.ANALYZING)

    await new Promise((r) => setTimeout(r, 3000))

    addPoints(SCAN_POINTS)
    addPetDiverted(1)
    addPpClosure(1)
    addToAuditLog({
      id: `TCCC-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(16).slice(2, 8).toUpperCase()}`,
      material: 'PET',
      timestamp: new Date().toISOString(),
    })
    updateCollectionRate(collectionRate + 0.02)

    setState(STATES.SUCCESS)
  }, [addPoints, addPetDiverted, addPpClosure, addToAuditLog, updateCollectionRate, collectionRate])

  const handleReset = () => {
    setState(STATES.IDLE)
  }

  const videoConstraints = {
    width: { ideal: 640 },
    height: { ideal: 480 },
    facingMode: 'environment',
  }

  return (
    <div className="space-y-4">
      <div className="text-center">
        <p className="text-xs font-medium text-charcoal-light uppercase tracking-wider">
          AI Verification
        </p>
        <h2 className="text-xl font-bold text-charcoal mt-1">
          Scan Coca-Cola Products
        </h2>
      </div>

      <div className="relative aspect-[4/5] max-h-[70vh] bg-charcoal rounded-2xl overflow-hidden">
        {/* Live camera or placeholder */}
        <div className="absolute inset-0 bg-charcoal">
          {!error ? (
            <Webcam
              ref={webcamRef}
              audio={false}
              videoConstraints={videoConstraints}
              screenshotFormat="image/jpeg"
              onUserMediaError={() => setError('Camera access denied')}
              className="w-full h-full object-cover"
              style={{ transform: 'scaleX(-1)' }}
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-4">
              <div className="w-16 h-16 rounded-full border-2 border-white/30 flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
                  <path d="M4.5 4.5a3 3 0 00-3 3v9a3 3 0 003 3h8.25a3 3 0 003-3v-9a3 3 0 00-3-3H4.5zM19.94 18.75l-2.69-2.69V7.94l2.69-2.69c.944-.945 2.56-.276 2.56 1.06v11.38c0 1.336-1.616 2.005-2.56 1.06z" />
                </svg>
              </div>
              <p className="text-sm text-center">{error}</p>
              <p className="text-xs text-white/70 mt-2">Using demo mode — tap Start Scan</p>
            </div>
          )}
        </div>

        {/* Scanning viewfinder - corner brackets */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-6 left-6 w-12 h-12 border-l-4 border-t-4 border-[#F40009]" />
          <div className="absolute top-6 right-6 w-12 h-12 border-r-4 border-t-4 border-[#F40009]" />
          <div className="absolute bottom-24 left-6 w-12 h-12 border-l-4 border-b-4 border-[#F40009]" />
          <div className="absolute bottom-24 right-6 w-12 h-12 border-r-4 border-b-4 border-[#F40009]" />
          <div className="absolute inset-8 border-2 border-[#F40009]/40 rounded-2xl" />
        </div>

        {/* AI Analysis overlay */}
        <AnimatePresence>
          {state === STATES.ANALYZING && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-charcoal/95 backdrop-blur-sm"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                className="w-16 h-16 rounded-full border-4 border-[#F40009] border-t-transparent"
              />
              <p className="text-white font-semibold mt-4">AI Analysis</p>
              <p className="text-white/70 text-sm mt-1">Verifying product & Deposit Return System code</p>
              <p className="text-white/50 text-xs mt-2">~3 seconds</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Success modal overlay */}
        <AnimatePresence>
          {state === STATES.SUCCESS && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-charcoal/98 p-6"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', damping: 15 }}
                className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mb-4 border-2 border-green-500/50"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-10 h-10 text-green-500">
                  <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
                </svg>
              </motion.div>
              <p className="text-white font-bold text-lg text-center">Verified</p>
              <div className="mt-4 space-y-2 w-full max-w-[280px]">
                <div className="bg-white/10 rounded-xl px-4 py-3 text-center">
                  <p className="text-[#F40009] font-semibold text-sm">
                    The Coca-Cola Company Product Verified
                  </p>
                </div>
                <div className="bg-white/10 rounded-xl px-4 py-3 text-center">
                  <p className="text-white/90 text-sm">
                    Deposit Return System Code Validated
                  </p>
                </div>
                <div className="bg-[#F40009]/20 rounded-xl px-4 py-2 text-center">
                  <p className="text-white font-semibold text-sm">+{SCAN_POINTS} Impact Points</p>
                </div>
              </div>
              <button
                onClick={handleReset}
                className="mt-6 px-8 py-3 bg-[#F40009] text-white font-semibold rounded-xl hover:bg-[#d90008] transition-colors"
              >
                Scan Again
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scan button */}
        {state === STATES.IDLE && (
          <div className="absolute bottom-6 left-0 right-0 flex justify-center">
            <button
              onClick={handleStartScan}
              className="w-20 h-20 rounded-full bg-[#F40009] border-4 border-white/50 flex items-center justify-center text-white font-bold shadow-xl hover:scale-105 active:scale-95 transition-transform"
            >
              Start Scan
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Scan
