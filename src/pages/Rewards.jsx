import { useState } from 'react'
import { motion } from 'framer-motion'
import { useImpact } from '../context/ImpactContext'

const REWARDS = [
  {
    id: 'hat',
    name: 'Coca-Cola Heritage Hat',
    image: 'https://www.coca-colastore.com/media/catalog/product/1/5/15082_1.jpg',
    cost: 500,
  },
  {
    id: 'shirt',
    name: 'Classic Coca-Cola T-Shirt',
    image: 'https://www.coca-colastore.com/media/catalog/product/1/4/14986_v1.jpg',
    cost: 1000,
  },
]

function Rewards() {
  const { impactPoints, deductPoints } = useImpact()
  const [redeeming, setRedeeming] = useState(null)
  const [message, setMessage] = useState(null)
  const [imageErrors, setImageErrors] = useState({})

  const handleRedeem = (reward) => {
    if (impactPoints < reward.cost) {
      setMessage({ type: 'error', text: 'Insufficient Points' })
      setTimeout(() => setMessage(null), 3000)
      return
    }
    setRedeeming(reward.id)
    setTimeout(() => {
      deductPoints(reward.cost)
      setRedeeming(null)
      setMessage({ type: 'success', text: `Redeemed! ${reward.name} will ship soon.` })
      setTimeout(() => setMessage(null), 3000)
    }, 800)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-charcoal-light uppercase tracking-wider">
            Merchandise Gallery
          </p>
          <h2 className="text-xl font-bold text-charcoal mt-1">
            Rewards
          </h2>
        </div>
        <div className="bg-[#F40009] text-white px-4 py-2 rounded-xl">
          <p className="text-[10px] uppercase tracking-wider opacity-90">Your Points</p>
          <p className="text-xl font-bold">{impactPoints}</p>
        </div>
      </div>

      {message && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`px-4 py-3 rounded-xl text-sm font-medium ${
            message.type === 'success'
              ? 'bg-green-100 text-green-800'
              : 'bg-amber-100 text-amber-800'
          }`}
        >
          {message.text}
        </motion.div>
      )}

      <div className="grid gap-5">
        {REWARDS.map((reward, i) => (
          <motion.div
            key={reward.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm"
          >
            <div className="aspect-[4/3] bg-gray-100 relative overflow-hidden flex items-center justify-center">
              {!imageErrors[reward.id] ? (
                <img
                  src={reward.image}
                  alt={reward.name}
                  className="w-full h-full object-cover"
                  onError={() => setImageErrors((prev) => ({ ...prev, [reward.id]: true }))}
                />
              ) : (
                <div className="text-charcoal-light text-sm text-center px-4 py-8">
                  {reward.name}
                </div>
              )}
              <div className="absolute top-3 right-3 bg-[#F40009] text-white px-3 py-1 rounded-lg text-sm font-bold">
                {reward.cost} Points
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-charcoal">{reward.name}</h3>
              <button
                onClick={() => handleRedeem(reward)}
                disabled={redeeming === reward.id || impactPoints < reward.cost}
                className="mt-3 w-full py-3 bg-[#F40009] text-white font-semibold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#d90008] transition-colors"
              >
                {impactPoints < reward.cost
                  ? 'Insufficient Points'
                  : redeeming === reward.id
                  ? 'Redeeming...'
                  : 'Redeem'}
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <p className="text-xs text-charcoal-light text-center">
        Earn Impact Points by scanning Coca-Cola products. The Coca-Cola Company.
      </p>
    </div>
  )
}

export default Rewards
