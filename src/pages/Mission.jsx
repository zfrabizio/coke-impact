import { motion } from 'framer-motion'

function Mission() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <p className="text-xs font-medium text-charcoal-light uppercase tracking-wider">
          Partner to Collect
        </p>
        <h2 className="text-2xl font-bold text-charcoal mt-1">
          The Mission
        </h2>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="space-y-6"
      >
        <div className="text-center py-4">
          <p
            className="text-2xl font-light text-charcoal italic tracking-wide"
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
          >
            Real Magic
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <p className="text-charcoal leading-relaxed">
            Our mission is to collect and recycle the equivalent of every bottle or can we sell globally by 2030, and reach 75% collection efficiency by 2035.
          </p>
          <p className="text-charcoal leading-relaxed mt-4">
            Every scan powers the circular economy.
          </p>
        </div>

        <div className="bg-[#F40009]/5 border border-[#F40009]/20 rounded-2xl p-6">
          <h3 className="font-semibold text-charcoal mb-2">
            How You Help
          </h3>
          <p className="text-sm text-charcoal-light leading-relaxed">
            When you scan Coca-Cola products with this app, you contribute to verifiable impact data. The Coca-Cola Company uses this to track progress toward our World Without Waste goals and invest in recycling infrastructure worldwide.
          </p>
        </div>

        <div className="text-center py-4">
          <p className="text-xs text-charcoal-light uppercase tracking-wider">
            The Coca-Cola Company
          </p>
          <p className="text-[10px] text-charcoal-light mt-1">
            World Without Waste Initiative
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default Mission
