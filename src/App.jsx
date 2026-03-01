import React, { useState } from 'react';
import Webcam from 'react-webcam';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Camera, Gift, Shield, CheckCircle, X, AlertTriangle, Trophy, LogOut, Building2, ShoppingCart } from 'lucide-react';

const generateBarcode = () => `SSS-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

const LOCAL_INITIATIVES = [
  {
    id: 'river',
    name: 'Tuscaloosa River Cleanup',
    desc: 'Support waterway restoration and trash removal along local rivers.',
    partner: 'Black Warrior Riverkeeper',
    partnerBio: 'A nonprofit dedicated to protecting and restoring the Black Warrior River and its tributaries. They monitor water quality, remove illegal dumps, and organize community cleanups along the Tuscaloosa Riverwalk and watershed.',
    activities: 'Quarterly shoreline cleanups, riverbank debris removal, water quality monitoring, and environmental education at cleanup sites.',
    communityGives: 'Volunteer kits (gloves, bags, pickers), Coca-Cola refreshments and branded supplies, waste hauling and proper disposal, and improved public access to clean waterways for fishing and recreation.',
    detail: 'Your credits translate into real resources: 100 credits = 1 volunteer kit. 500 credits = Coca-Cola provides refreshments and branded supplies for a full cleanup day. 10,000 credits = sponsors a half-day event with Coca-Cola staff support.',
    img: 'https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'schools',
    name: 'UA Recycling Education',
    desc: 'Help schools get recycling bins and educational materials.',
    partner: 'University of Alabama Office of Sustainability & Keep Alabama Beautiful',
    partnerBio: 'UA Sustainability runs campus recycling programs and outreach. Keep Alabama Beautiful is a state affiliate providing education and resources to schools across Alabama.',
    activities: 'Classroom recycling bin installation, recycling curriculum and lesson plans, in-school assemblies on circular economy, and teacher training workshops.',
    communityGives: 'Recycling bins for K–12 classrooms, educational kits (posters, activity sheets, sorting guides), Coca-Cola sustainability workshops led by educators, and long-term behavior change for students and families.',
    detail: '50 credits = 1 classroom recycling bin. 200 credits = full educational kit for one school. 750 credits = Coca-Cola delivers a recycling workshop with a sustainability educator.',
    img: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'volunteer',
    name: 'Keep Tuscaloosa Beautiful',
    desc: 'Support volunteer clean-up events and community gardens.',
    partner: 'Keep Tuscaloosa Beautiful (Keep America Beautiful affiliate)',
    partnerBio: 'Local affiliate focused on litter prevention, recycling, and beautification. They run Adopt-a-Spot, Great American Cleanup, and community garden projects.',
    activities: 'Neighborhood litter sweeps, roadside cleanups, community garden build days, tree plantings, and recycling collection at local events.',
    communityGives: 'Volunteer supplies (gloves, bags, safety vests), garden beds and soil for community plots, Coca-Cola beverages and branded materials at events, and a trained volunteer coordinator for each project.',
    detail: '100 credits = supplies for one volunteer. 400 credits = materials for a community garden bed. 10,000 credits = Coca-Cola sponsors a full volunteer event with beverages and a volunteer coordinator.',
    img: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'sponsor',
    name: 'Coca-Cola Event Sponsorship',
    desc: 'Request The Coca-Cola Company to sponsor your school or company event.',
    partner: null,
    detail: 'Reach 50,000 total pledged credits to qualify for sponsorship. Once met, The Coca-Cola Company will sponsor your event with: branded beverages, Coca-Cola tents/banners, a company representative, and promotional materials. Available only for schools and corporations.',
    threshold: 50000,
    orgOnly: true,
    img: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=400',
  },
];

const REWARDS = [
  { id: 'hat', name: 'Coca-Cola Heritage Hat', price: 500, img: '/images/coke-hat.png' },
  { id: 'shirt', name: 'Classic Coca-Cola T-Shirt', price: 1000, img: '/images/coke-shirt.png' },
  { id: 'towel', name: 'Coca-Cola Beach Towel', price: 750, img: '/images/coke-towel.png' },
  { id: 'keychain', name: 'Coca-Cola Keychain', price: 250, img: '/images/coke-keychain.png' },
  { id: 'gc5', name: '$5 Coca-Cola Gift Card', price: 500, img: '/images/coke-giftcard.png' },
  { id: 'gc10', name: '$10 Coca-Cola Gift Card', price: 1000, img: '/images/coke-giftcard.png' },
  { id: 'gc25', name: '$25 Coca-Cola Gift Card', price: 2500, img: '/images/coke-giftcard.png' },
];

const GOALS_TIMELINE = [
  { pts: 250, rewards: ['Coca-Cola Keychain'] },
  { pts: 500, rewards: ['Heritage Hat', '$5 Gift Card'] },
  { pts: 750, rewards: ['Beach Towel'] },
  { pts: 1000, rewards: ['Classic T-Shirt', '$10 Gift Card'] },
  { pts: 2500, rewards: ['$25 Gift Card'] },
];
const GOALS_MAX = 2500;

const REGIONS = [
  { id: 'tuscaloosa', name: 'Tuscaloosa, AL' },
  { id: 'birmingham', name: 'Birmingham, AL' },
  { id: 'atlanta', name: 'Atlanta, GA' },
  { id: 'nashville', name: 'Nashville, TN' },
];

const LEADERBOARD_BY_REGION = {
  tuscaloosa: [
    { name: 'Sarah M.', points: 2450 },
    { name: 'James K.', points: 2120 },
    { name: 'Emily R.', points: 1890 },
    { name: 'Michael T.', points: 1560 },
  ],
  birmingham: [
    { name: 'David L.', points: 4100 },
    { name: 'Jennifer W.', points: 3680 },
    { name: 'Robert H.', points: 2950 },
    { name: 'Amanda P.', points: 2210 },
  ],
  atlanta: [
    { name: 'Chris B.', points: 5200 },
    { name: 'Jessica M.', points: 4850 },
    { name: 'Kevin S.', points: 4320 },
    { name: 'Lauren F.', points: 3890 },
  ],
  nashville: [
    { name: 'Taylor R.', points: 3600 },
    { name: 'Morgan K.', points: 3140 },
    { name: 'Jordan L.', points: 2780 },
    { name: 'Casey N.', points: 2450 },
  ],
};

// Checkout form with local state to prevent focus loss on parent re-render
const CheckoutView = ({ cart, cartTotal, points, updateCartQuantity, removeFromCart, placeOrder, onBack }) => {
  const [form, setForm] = useState({ fullName: '', address1: '', address2: '', city: '', state: '', zip: '', phone: '', email: '' });
  const userCanAfford = points >= cartTotal;
  const isFormValid = form.fullName.trim() && form.address1.trim() && form.city.trim() && form.state.trim() && form.zip.trim() && form.email.trim();
  const canPlaceOrder = userCanAfford && cart.length > 0 && isFormValid;

  const handlePlaceOrder = () => {
    if (!canPlaceOrder) return;
    placeOrder();
  };

  const inputClass = 'w-full border border-gray-200 rounded-xl px-4 py-3 text-sm';
  return (
    <>
      <button onClick={onBack} className="text-gray-500 hover:text-[#F40009] text-sm font-medium mb-4">
        ← Back to Rewards
      </button>
      <h3 className="font-bold text-xl mb-4 text-gray-800">Checkout</h3>
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-6">
        <p className="text-xs font-bold text-gray-500 uppercase mb-3">Your cart</p>
        {cart.map((c) => (
          <div key={c.id} className="flex items-center gap-3 py-3 border-b border-gray-100 last:border-0">
            <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 shrink-0">
              <img src={c.img} className="w-full h-full object-cover" alt={c.name} onError={(e) => { e.target.style.display = 'none'; }} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm">{c.name}</p>
              <p className="text-[#F40009] text-xs font-bold">{c.price} × {c.quantity}</p>
            </div>
            <div className="flex items-center gap-1">
              <button onClick={() => updateCartQuantity(c.id, -1)} className="w-7 h-7 rounded bg-gray-100 text-gray-600 font-bold text-sm">−</button>
              <span className="w-6 text-center text-sm font-medium">{c.quantity}</span>
              <button onClick={() => updateCartQuantity(c.id, 1)} disabled={cartTotal + c.price > points} className="w-7 h-7 rounded bg-gray-100 text-gray-600 font-bold text-sm disabled:opacity-50 disabled:cursor-not-allowed">+</button>
            </div>
            <button onClick={() => removeFromCart(c.id)} className="text-gray-400 hover:text-red-500 text-sm">Remove</button>
          </div>
        ))}
        <p className="mt-3 font-bold text-right">Total: {cartTotal.toLocaleString()} credits</p>
      </div>
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
        <p className="text-xs font-bold text-gray-500 uppercase mb-4">Shipping information</p>
        <input type="text" placeholder="Full name" value={form.fullName} onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))} className={`${inputClass} mb-3`} />
        <input type="text" placeholder="Address line 1" value={form.address1} onChange={(e) => setForm((f) => ({ ...f, address1: e.target.value }))} className={`${inputClass} mb-3`} />
        <input type="text" placeholder="Address line 2 (optional)" value={form.address2} onChange={(e) => setForm((f) => ({ ...f, address2: e.target.value }))} className={`${inputClass} mb-3`} />
        <div className="grid grid-cols-2 gap-3 mb-3">
          <input type="text" placeholder="City" value={form.city} onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))} className={inputClass} />
          <input type="text" placeholder="State" value={form.state} onChange={(e) => setForm((f) => ({ ...f, state: e.target.value }))} className={inputClass} />
        </div>
        <div className="grid grid-cols-2 gap-3 mb-3">
          <input type="text" placeholder="ZIP code" value={form.zip} onChange={(e) => setForm((f) => ({ ...f, zip: e.target.value }))} className={inputClass} />
          <input type="tel" placeholder="Phone" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} className={inputClass} />
        </div>
        <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} className={inputClass} />
      </div>
      <button
        onClick={handlePlaceOrder}
        disabled={!canPlaceOrder}
        className="w-full bg-[#F40009] text-white py-4 rounded-xl font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Place Order — {cartTotal.toLocaleString()} credits
      </button>
    </>
  );
};

// Generate deterministic org leaderboard from org name (for demo)
const getOrgLeaderboard = (orgName, userPoints) => {
  const seed = (orgName || '').split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const names = ['Sarah M.', 'James K.', 'Emily R.', 'Michael T.', 'David L.', 'Jennifer W.', 'Robert H.', 'Amanda P.', 'Chris B.', 'Jessica M.'];
  return names.map((n, i) => ({
    name: n,
    points: Math.max(100, (seed % 3000) + i * 400 + (i % 3) * 200),
  })).sort((a, b) => b.points - a.points).slice(0, 6);
};

const App = () => {
  const [currentTab, setCurrentTab] = useState('login');
  const [points, setPoints] = useState(0);
  const [cansScanned, setCansScanned] = useState(0);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null); // null | 'success' | 'already_used' | 'invalid'
  const [pledges, setPledges] = useState({}); // { initiativeId: amount }
  const [usedCodes, setUsedCodes] = useState(() => new Set());
  const [envPoints, setEnvPoints] = useState(0); // For the Mission/Environment goal
  const [auditLog, setAuditLog] = useState([]);
  const [currentCanBarcode, setCurrentCanBarcode] = useState(() => generateBarcode());
  const [pledgeModal, setPledgeModal] = useState(null); // { initiative } or null
  const [pledgeAmount, setPledgeAmount] = useState(50);
  const [cart, setCart] = useState([]); // [{ id, name, price, img, quantity }]
  const [selectedRegion, setSelectedRegion] = useState('tuscaloosa');
  const [orgType, setOrgType] = useState(null); // 'corporation' | 'school'
  const [orgName, setOrgName] = useState('');
  const [loginMode, setLoginMode] = useState('individual'); // 'individual' | 'org'
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [usePrivateName, setUsePrivateName] = useState(false);
  const [privateUsername, setPrivateUsername] = useState('');

  const displayName = usePrivateName && privateUsername.trim()
    ? privateUsername.trim()
    : firstName.trim() && lastName.trim()
      ? `${firstName.trim()} ${lastName.trim().charAt(0).toUpperCase()}.`
      : '';

  const handleScan = (scannedData) => {
    setIsScanning(true);

    setTimeout(() => {
      setIsScanning(false);

      const isValidFormat = scannedData.startsWith('SSS-') || scannedData.toLowerCase().includes('coke');

      if (!isValidFormat) {
        setScanResult('invalid');
        return;
      }

      if (usedCodes.has(scannedData)) {
        setScanResult('already_used');
        return;
      }

      setUsedCodes(prev => new Set(prev).add(scannedData));
      setPoints(prev => prev + 50);
      setEnvPoints(prev => prev + 10);
      setCansScanned(prev => prev + 1);
      setScanResult('success');

      const newEntry = {
        id: `TXN-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
        code: scannedData,
        type: 'PET/PP Verified',
        timestamp: new Date().toLocaleTimeString(),
      };
      setAuditLog(prev => [newEntry, ...prev]);
    }, 2500);
  };

  const handleCompleteDisposal = () => {
    setScanResult(null);
    setCurrentCanBarcode(generateBarcode()); // New can after disposal
  };

  const handleScanDifferentItem = () => {
    setScanResult(null);
    setCurrentCanBarcode(generateBarcode()); // New can when rescanning same shows "Already Scanned"
  };

  const handlePledge = () => {
    if (!pledgeModal || pledgeAmount < 1 || pledgeAmount > points) return;
    setPoints(prev => prev - pledgeAmount);
    setPledges(prev => ({ ...prev, [pledgeModal.id]: (prev[pledgeModal.id] || 0) + pledgeAmount }));
    setPledgeModal(null);
    setPledgeAmount(50);
  };

  const cartTotal = cart.reduce((sum, c) => sum + c.price * c.quantity, 0);
  const userCanAfford = points >= cartTotal;

  const addToCart = (item) => {
    const existing = cart.find((c) => c.id === item.id);
    if (existing) {
      setCart((prev) => prev.map((c) => (c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c)));
    } else {
      setCart((prev) => [...prev, { ...item, quantity: 1 }]);
    }
  };

  const removeFromCart = (itemId) => {
    setCart((prev) => prev.filter((c) => c.id !== itemId));
  };

  const updateCartQuantity = (itemId, delta) => {
    setCart((prev) =>
      prev
        .map((c) => (c.id === itemId ? { ...c, quantity: Math.max(0, c.quantity + delta) } : c))
        .filter((c) => c.quantity > 0)
    );
  };

  const placeOrder = () => {
    if (!userCanAfford || cart.length === 0) return;
    setPoints((prev) => prev - cartTotal);
    setCart([]);
    setCurrentTab('thankyou');
  };

  const handleLogout = () => {
    setCurrentTab('login');
    setOrgType(null);
    setOrgName('');
    setLoginMode('individual');
    setFirstName('');
    setLastName('');
    setUsePrivateName(false);
    setPrivateUsername('');
  };

  const PageWrapper = ({ children }) => (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pb-20 p-4">
      {children}
    </motion.div>
  );

  if (currentTab === 'login') {
    return (
      <div className="h-screen w-full max-w-md mx-auto bg-white flex flex-col items-center justify-center p-8">
        <img src="https://upload.wikimedia.org/wikipedia/commons/c/ce/Coca-Cola_logo.svg" className="w-48 mb-10" alt="Coca-Cola" />
        <h1 className="text-2xl font-bold text-gray-800 mb-2 text-center">Welcome to Coca-Cola Impact</h1>
        <p className="text-gray-500 mb-6 font-light italic text-sm text-center">Real Magic, Real-Time Collection</p>
        <p className="text-xs font-bold text-gray-500 uppercase mb-3 w-full">Create your account</p>
        <div className="flex gap-3 mb-6 w-full">
          <button
            onClick={() => setLoginMode('individual')}
            className={`flex-1 py-3 rounded-xl font-bold border-2 transition-colors ${loginMode === 'individual' ? 'border-[#F40009] bg-[#F40009]/5 text-[#F40009]' : 'border-gray-200 text-gray-500'}`}
          >
            Individual
          </button>
          <button
            onClick={() => setLoginMode('org')}
            className={`flex-1 py-3 rounded-xl font-bold border-2 transition-colors ${loginMode === 'org' ? 'border-[#F40009] bg-[#F40009]/5 text-[#F40009]' : 'border-gray-200 text-gray-500'}`}
          >
            School / Corporation
          </button>
        </div>
        <p className="text-xs text-gray-500 mb-6 w-full">
          {loginMode === 'individual' ? 'Use the app as an individual. You can optionally link a school or company later.' : 'Join your organization’s leaderboard. We’ll ask for your school or company after you sign up.'}
        </p>
        <button
          onClick={() => setCurrentTab('name-setup')}
          className="w-full bg-[#F40009] text-white py-4 rounded-full font-bold shadow-lg"
        >
          Create Account & Continue
        </button>
      </div>
    );
  }

  if (currentTab === 'name-setup') {
    const canContinue = usePrivateName ? privateUsername.trim().length > 0 : (firstName.trim().length > 0 && lastName.trim().length > 0);
    const previewName = usePrivateName && privateUsername.trim() ? privateUsername.trim() : (firstName.trim() && lastName.trim() ? `${firstName.trim()} ${lastName.trim().charAt(0).toUpperCase()}.` : '—');
    return (
      <div className="h-screen w-full max-w-md mx-auto bg-white flex flex-col p-8">
        <button onClick={() => setCurrentTab('login')} className="self-start text-gray-500 hover:text-[#F40009] text-sm font-medium mb-4">
          ← Back
        </button>
        <img src="https://upload.wikimedia.org/wikipedia/commons/c/ce/Coca-Cola_logo.svg" className="w-32 mb-6 mx-auto" alt="Coca-Cola" />
        <h2 className="text-xl font-bold text-gray-800 mb-1">Your name</h2>
        <p className="text-gray-500 text-sm mb-6">This will appear on leaderboards (e.g., &quot;Zachary F&quot;). You can use a private username instead to protect your privacy.</p>
        <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">First name</label>
        <input
          type="text"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          placeholder="First name"
          disabled={usePrivateName}
          className="w-full border border-gray-200 rounded-xl px-4 py-3 mb-4 text-sm disabled:opacity-50 disabled:bg-gray-50"
        />
        <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Last name</label>
        <input
          type="text"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          placeholder="Last name"
          disabled={usePrivateName}
          className="w-full border border-gray-200 rounded-xl px-4 py-3 mb-4 text-sm disabled:opacity-50 disabled:bg-gray-50"
        />
        <label className="flex items-center gap-3 mb-4 cursor-pointer">
          <input type="checkbox" checked={usePrivateName} onChange={(e) => setUsePrivateName(e.target.checked)} className="rounded" />
          <span className="text-sm font-medium text-gray-700">Use a private display name to protect my privacy</span>
        </label>
        {usePrivateName && (
          <>
            <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Private display name</label>
            <input
              type="text"
              value={privateUsername}
              onChange={(e) => setPrivateUsername(e.target.value)}
              placeholder="e.g. EcoHero_42 or SustainableStar"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 mb-4 text-sm"
            />
          </>
        )}
        <div className="mb-6 p-3 bg-gray-50 rounded-xl">
          <p className="text-xs font-bold text-gray-500 uppercase mb-1">Leaderboard name preview</p>
          <p className="font-semibold text-gray-800">{previewName}</p>
        </div>
        <button
          onClick={() => setCurrentTab(loginMode === 'org' ? 'org-setup' : 'org-prompt')}
          disabled={!canContinue}
          className="w-full bg-[#F40009] text-white py-4 rounded-full font-bold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue
        </button>
      </div>
    );
  }

  if (currentTab === 'org-prompt') {
    return (
      <div className="h-screen w-full max-w-md mx-auto bg-white flex flex-col p-8 items-center justify-center">
        <img src="https://upload.wikimedia.org/wikipedia/commons/c/ce/Coca-Cola_logo.svg" className="w-32 mb-8" alt="Coca-Cola" />
        <h2 className="text-xl font-bold text-gray-800 mb-2 text-center">Almost there</h2>
        <p className="text-gray-500 text-sm mb-8 text-center">Are you with any school or corporation? Connect to compete on their leaderboard and be eligible for annual Coca-Cola Sustainability Champion awards.</p>
        <div className="flex flex-col gap-3 w-full">
          <button
            onClick={() => setCurrentTab('org-setup')}
            className="w-full bg-[#F40009] text-white py-4 rounded-full font-bold"
          >
            Yes, connect my organization
          </button>
          <button
            onClick={() => setCurrentTab('home')}
            className="w-full bg-gray-100 text-gray-600 py-4 rounded-full font-bold"
          >
            No, continue as individual
          </button>
        </div>
      </div>
    );
  }

  if (currentTab === 'org-setup') {
    return (
      <div className="h-screen w-full max-w-md mx-auto bg-white flex flex-col p-8">
        <button onClick={() => setCurrentTab('home')} className="self-start text-gray-500 hover:text-[#F40009] text-sm font-medium mb-4">
          ← Back to app
        </button>
        <img src="https://upload.wikimedia.org/wikipedia/commons/c/ce/Coca-Cola_logo.svg" className="w-36 mb-8 mx-auto" alt="Coca-Cola" />
        <h2 className="text-xl font-bold text-gray-800 mb-1">Connect Your Organization</h2>
        <p className="text-gray-500 text-sm mb-6">Compete on your company or school leaderboard. Coca-Cola announces annual winners from each participating organization.</p>
        <p className="text-xs font-bold text-gray-500 uppercase mb-2">I am participating as</p>
        <div className="flex gap-3 mb-6">
          <button
            onClick={() => setOrgType('corporation')}
            className={`flex-1 py-3 rounded-xl font-bold border-2 ${orgType === 'corporation' ? 'border-[#F40009] bg-[#F40009]/5 text-[#F40009]' : 'border-gray-200 text-gray-500'}`}
          >
            Corporation
          </button>
          <button
            onClick={() => setOrgType('school')}
            className={`flex-1 py-3 rounded-xl font-bold border-2 ${orgType === 'school' ? 'border-[#F40009] bg-[#F40009]/5 text-[#F40009]' : 'border-gray-200 text-gray-500'}`}
          >
            School
          </button>
        </div>
        <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">
          {orgType === 'corporation' ? 'Company name' : orgType === 'school' ? 'School name' : 'Organization name'}
        </label>
        <input
          type="text"
          value={orgName}
          onChange={(e) => setOrgName(e.target.value.trim())}
          placeholder={orgType === 'corporation' ? 'e.g. Acme Corp' : orgType === 'school' ? 'e.g. University of Alabama' : 'Enter name'}
          className="w-full border border-gray-200 rounded-xl px-4 py-3 mb-6 text-sm"
        />
        <button
          onClick={() => setCurrentTab('home')}
          disabled={!orgType || !orgName}
          className="w-full bg-[#F40009] text-white py-4 rounded-full font-bold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue to Coca-Cola Impact
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full max-w-md mx-auto bg-gray-50 relative overflow-hidden flex flex-col shadow-2xl">
      {/* Header */}
      <div className="bg-[#F40009] p-6 text-white shrink-0">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-xs opacity-80">Sustainability Portfolio</p>
            <h2 className="text-xl font-bold">The Coca-Cola Company</h2>
            {displayName && <p className="text-xs opacity-90 mt-1">Hi, {displayName}</p>}
          </div>
          <div className="text-right">
            <p className="text-2xl font-black">{points}</p>
            <p className="text-[10px] uppercase tracking-wider">Impact Credits</p>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto">
        <AnimatePresence mode="wait">
          {currentTab === 'home' && (
            <PageWrapper key="home">
              <div className="bg-white rounded-2xl p-6 shadow-sm mb-6 border-l-4 border-[#F40009]">
                <h3 className="text-gray-400 text-xs font-bold uppercase mb-1">Goals Timeline</h3>
                <p className="text-sm text-gray-600 mb-4">Your Impact Credits unlock rewards as you progress</p>
                <div className="relative min-h-[240px]">
                  {/* Line graph background */}
                  <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-gray-200 rounded-full" />
                  <motion.div
                    className="absolute left-4 top-2 w-0.5 bg-[#F40009] rounded-full origin-top"
                    initial={{ height: 0 }}
                    animate={{ height: `${Math.min(100, (points / GOALS_MAX) * 100)}%` }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                  />
                  <div className="space-y-1 pl-10">
                    {GOALS_TIMELINE.map((goal, i) => {
                      const reached = points >= goal.pts;
                      return (
                        <div key={i} className={`relative flex items-start gap-3 py-2 ${reached ? '' : 'opacity-60'}`}>
                          <span className={`absolute -left-6 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 shrink-0 ${reached ? 'bg-[#F40009] border-[#F40009]' : 'bg-white border-gray-300'}`} />
                          <div className="flex-1 min-w-0">
                            <p className="font-bold text-sm text-gray-800">{goal.pts.toLocaleString()} pts</p>
                            <p className="text-xs text-gray-500">{goal.rewards.join(' · ')}</p>
                          </div>
                          {reached && <CheckCircle size={16} className="text-[#F40009] shrink-0 mt-0.5" />}
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
                  <span className="text-xs text-gray-500">{points.toLocaleString()} / {GOALS_MAX.toLocaleString()} credits</span>
                  <span className="text-xs font-bold text-[#F40009]">{cansScanned} scans this session</span>
                </div>
              </div>
              {/* Organization or Regional Leaderboard */}
              <div className="bg-white rounded-2xl p-6 shadow-sm mb-6 border border-gray-100">
                <div className="flex items-center gap-2 mb-4">
                  <Trophy size={20} className="text-[#F40009]" />
                  <h3 className="font-bold text-gray-800">
                    {orgName ? `${orgName} Leaderboard` : 'Regional Leaderboard'}
                  </h3>
                </div>
                {orgName ? (
                  <>
                    <p className="text-xs text-gray-500 mb-4">Top recyclers at your {orgType === 'school' ? 'school' : 'company'}. Coca-Cola announces one annual winner per participating organization.</p>
                    <div className="space-y-2">
                      {[...getOrgLeaderboard(orgName, points), { name: displayName || 'You', points, isYou: true }]
                        .sort((a, b) => b.points - a.points)
                        .map((entry, i) => (
                        <div key={i} className={`flex items-center justify-between py-2 px-3 rounded-lg ${entry.isYou ? 'bg-[#F40009]/10 border border-[#F40009]/30' : 'bg-gray-50'}`}>
                          <div className="flex items-center gap-3">
                            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${i === 0 ? 'bg-yellow-400 text-yellow-900' : i === 1 ? 'bg-gray-300 text-gray-700' : i === 2 ? 'bg-amber-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
                              {i + 1}
                            </span>
                            <span className="font-medium text-sm">{entry.name}{entry.isYou ? ' (You)' : ''}</span>
                          </div>
                          <span className="font-bold text-[#F40009]">{entry.points.toLocaleString()} pts</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 p-4 bg-[#F40009]/5 rounded-xl border border-[#F40009]/20">
                      <p className="text-xs font-bold text-[#F40009] uppercase mb-1">Annual Coca-Cola Sustainability Champion</p>
                      <p className="text-sm text-gray-700">Each year, The Coca-Cola Company selects the #1 recycler from each participating {orgType === 'school' ? 'school' : 'company'} and awards them: VIP experience at World of Coca-Cola (Atlanta), $500 Coca-Cola Gift Card, premium merchandise package, and featured recognition on the Coca-Cola Impact platform.</p>
                    </div>
                  </>
                ) : (
                  <>
                    <select
                      value={selectedRegion}
                      onChange={(e) => setSelectedRegion(e.target.value)}
                      className="w-full mb-4 px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium"
                    >
                      {REGIONS.map((r) => (
                        <option key={r.id} value={r.id}>{r.name}</option>
                      ))}
                    </select>
                    <div className="space-y-2">
                      {[...(LEADERBOARD_BY_REGION[selectedRegion] || []), { name: displayName || 'You', points, isYou: true }]
                        .sort((a, b) => b.points - a.points)
                        .map((entry, i) => (
                        <div key={i} className={`flex items-center justify-between py-2 px-3 rounded-lg ${entry.isYou ? 'bg-[#F40009]/10 border border-[#F40009]/30' : 'bg-gray-50'}`}>
                          <div className="flex items-center gap-3">
                            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${i === 0 ? 'bg-yellow-400 text-yellow-900' : i === 1 ? 'bg-gray-300 text-gray-700' : i === 2 ? 'bg-amber-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
                              {i + 1}
                            </span>
                            <span className="font-medium text-sm">{entry.name}{entry.isYou ? ' (You)' : ''}</span>
                          </div>
                          <span className="font-bold text-[#F40009]">{entry.points.toLocaleString()} pts</span>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {auditLog.length > 0 && (
                <details className="bg-white rounded-2xl p-4 shadow-sm mb-6">
                  <summary className="font-bold text-sm cursor-pointer">Audit Log ({auditLog.length})</summary>
                  <div className="mt-3 space-y-2 max-h-32 overflow-y-auto">
                    {auditLog.slice(0, 5).map((entry) => (
                      <div key={entry.id} className="text-xs border-b border-gray-100 pb-2 last:border-0">
                        <span className="font-mono text-gray-500">{entry.id}</span>
                        <span className="block text-gray-400">{entry.type} · {entry.timestamp}</span>
                      </div>
                    ))}
                  </div>
                </details>
              )}

              <h3 className="font-bold text-gray-800 mb-4">Local Impact — Pledge Your Credits</h3>
              <p className="text-xs text-gray-500 mb-4">Credits fund real resources: equipment, refreshments, educational kits, and event sponsorship. See each initiative for what Coca-Cola provides.</p>
              {LOCAL_INITIATIVES.filter((init) => !init.orgOnly || orgName).map((init) => (
                <div key={init.id} className="rounded-2xl overflow-hidden shadow-sm bg-white p-4 mb-4">
                  <img src={init.img} className="w-full h-32 object-cover rounded-xl mb-4" alt={init.name} />
                  <h4 className="font-bold text-gray-800">{init.name}</h4>
                  {init.partner && (
                    <p className="text-xs font-semibold text-[#F40009] mb-1">Partner: {init.partner}</p>
                  )}
                  <p className="text-sm text-gray-500 mb-2">{init.desc}</p>
                  {init.communityGives && (
                    <p className="text-xs text-gray-600 mb-2">Gives to community: {init.communityGives.split('. ')[0]}.</p>
                  )}
                  {init.threshold && (
                    <p className="text-xs font-semibold text-[#F40009] mb-2">Requires {init.threshold.toLocaleString()} credits to qualify for event sponsorship</p>
                  )}
                  {pledges[init.id] > 0 && (
                    <p className="text-xs text-[#F40009] font-semibold mb-2">You pledged {pledges[init.id]} credits</p>
                  )}
                  <button
                    onClick={() => setPledgeModal(init)}
                    disabled={points < 10}
                    className="text-[#F40009] font-bold text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Pledge Credits →
                  </button>
                </div>
              ))}
            </PageWrapper>
          )}

          {currentTab === 'scan' && (
            <PageWrapper key="scan">
              <div className="relative rounded-3xl overflow-hidden bg-black aspect-[3/4] shadow-2xl">
                <Webcam className="h-full w-full object-cover opacity-80" />
                <div className="absolute inset-4 border-2 border-white/50 rounded-lg pointer-events-none">
                  <div className="absolute top-4 left-4 w-8 h-8 border-t-4 border-l-4 border-[#F40009] rounded-tl" />
                  <div className="absolute top-4 right-4 w-8 h-8 border-t-4 border-r-4 border-[#F40009] rounded-tr" />
                  <div className="absolute bottom-4 left-4 w-8 h-8 border-b-4 border-l-4 border-[#F40009] rounded-bl" />
                  <div className="absolute bottom-4 right-4 w-8 h-8 border-b-4 border-r-4 border-[#F40009] rounded-br" />
                </div>
                <div className="absolute top-4 left-4 right-4 bg-black/60 rounded-lg px-3 py-2 text-[10px] font-mono text-green-400 truncate">
                  SIP. SCAN. SCORE.: {currentCanBarcode}
                </div>
                
                {isScanning && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm">
                    <div className="text-center text-white">
                      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="w-12 h-12 border-4 border-[#F40009] border-t-transparent rounded-full mx-auto mb-4" />
                      <p className="font-bold tracking-widest uppercase text-sm">AI Analyzing PET Stream...</p>
                    </div>
                  </div>
                )}

                {scanResult === 'success' && !isScanning && (
                  <motion.div initial={{ y: 50 }} animate={{ y: 0 }} className="absolute bottom-4 left-4 right-4 bg-white p-6 rounded-2xl shadow-2xl">
                    <div className="flex items-center gap-4 text-green-600 mb-2">
                      <CheckCircle size={24} />
                      <span className="font-bold">Coca-Cola Product Verified</span>
                    </div>
                    <p className="text-xs text-gray-500 mb-2">+50 Impact Credits · +10 Env. Points</p>
                    <p className="text-[10px] text-gray-400 mb-4 font-mono">D-DRS: {currentCanBarcode}</p>
                    <button onClick={handleCompleteDisposal} className="w-full bg-gray-100 py-3 rounded-xl font-bold text-gray-800">Complete Disposal</button>
                  </motion.div>
                )}

                {scanResult === 'already_used' && !isScanning && (
                  <motion.div initial={{ y: 50 }} animate={{ y: 0 }} className="absolute bottom-4 left-4 right-4 bg-amber-50 border border-amber-200 p-6 rounded-2xl shadow-2xl">
                    <div className="flex items-center gap-4 text-amber-600 mb-2">
                      <AlertTriangle size={24} />
                      <span className="font-bold">Duplicate Detected</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">This bottle has already been diverted from the waste stream. Points cannot be issued twice.</p>
                    <button onClick={handleScanDifferentItem} className="w-full bg-amber-100 py-3 rounded-xl font-bold text-amber-800">Scan Different Item</button>
                  </motion.div>
                )}

                {scanResult === 'invalid' && !isScanning && (
                  <motion.div initial={{ y: 50 }} animate={{ y: 0 }} className="absolute bottom-4 left-4 right-4 bg-red-50 border border-red-200 p-6 rounded-2xl shadow-2xl">
                    <div className="flex items-center gap-4 text-red-600 mb-2">
                      <AlertTriangle size={24} />
                      <span className="font-bold">Invalid Code</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">Please scan a &quot;SIP. SCAN. SCORE.&quot; code from a Coca-Cola product (format: SSS-XXXX).</p>
                    <button onClick={() => setScanResult(null)} className="w-full bg-red-100 py-3 rounded-xl font-bold text-red-800">Try Again</button>
                  </motion.div>
                )}
              </div>
              {!isScanning && !scanResult && (
                <button onClick={() => handleScan(currentCanBarcode)} className="w-full mt-6 bg-[#F40009] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2">
                  <Camera size={20} /> Start AI Verification Scan
                </button>
              )}
            </PageWrapper>
          )}

          {currentTab === 'rewards' && (
            <PageWrapper key="rewards">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-xl text-gray-800">Coca-Cola Heritage Collection</h3>
                {cart.length > 0 && (
                  <button
                    onClick={() => setCurrentTab('checkout')}
                    className="flex items-center gap-2 bg-[#F40009] text-white px-4 py-2 rounded-full text-sm font-bold"
                  >
                    <ShoppingCart size={18} />
                    Cart ({cart.reduce((s, c) => s + c.quantity, 0)})
                  </button>
                )}
              </div>
              <div className="grid grid-cols-2 gap-4">
                {REWARDS.map((item, i) => (
                  <div key={item.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                    <div className="relative w-full aspect-square rounded-xl mb-3 overflow-hidden bg-[#F40009]">
                      <img src={item.img} className="w-full h-full object-cover" alt={item.name} onError={(e) => { e.target.style.display = 'none'; e.target.nextElementSibling?.classList.remove('hidden'); }} />
                      <div className="hidden absolute inset-0 flex flex-col items-center justify-center p-4 bg-[#F40009]">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/c/ce/Coca-Cola_logo.svg" alt="Coca-Cola" className="w-3/4 h-auto opacity-90 mb-1" />
                        <span className="text-white text-xs font-medium text-center">{item.name}</span>
                      </div>
                    </div>
                    <p className="font-bold text-sm text-gray-800">{item.name}</p>
                    <p className="text-[#F40009] font-bold text-xs mb-3">{item.price} Credits</p>
                    <button
                      onClick={() => addToCart(item)}
                      disabled={points < item.price}
                      className={`w-full py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest ${points >= item.price ? 'bg-[#F40009] text-white' : 'bg-gray-100 text-gray-400'}`}
                    >
                      {points >= item.price ? 'Add to Cart' : 'Keep Scanning'}
                    </button>
                  </div>
                ))}
              </div>
            </PageWrapper>
          )}

          {currentTab === 'checkout' && (
            <PageWrapper key="checkout">
              {cart.length === 0 ? (
                <>
                  <button onClick={() => setCurrentTab('rewards')} className="text-gray-500 hover:text-[#F40009] text-sm font-medium mb-4">
                    ← Back to Rewards
                  </button>
                  <h3 className="font-bold text-xl mb-4 text-gray-800">Checkout</h3>
                  <div className="bg-white rounded-2xl p-8 text-center shadow-sm border border-gray-100 mb-6">
                    <p className="text-gray-500 mb-4">Your cart is empty.</p>
                    <button onClick={() => setCurrentTab('rewards')} className="text-[#F40009] font-bold">Browse rewards</button>
                  </div>
                </>
              ) : (
                <CheckoutView
                  cart={cart}
                  cartTotal={cartTotal}
                  points={points}
                  updateCartQuantity={updateCartQuantity}
                  removeFromCart={removeFromCart}
                  placeOrder={placeOrder}
                  onBack={() => setCurrentTab('rewards')}
                />
              )}
            </PageWrapper>
          )}

          {currentTab === 'thankyou' && (
            <PageWrapper key="thankyou">
              <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
                <img src="https://upload.wikimedia.org/wikipedia/commons/c/ce/Coca-Cola_logo.svg" className="w-32 mb-8" alt="Coca-Cola" />
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Thank You!</h2>
                <p className="text-gray-600 mb-6 max-w-sm">Your order has been placed. The Coca-Cola Company appreciates your commitment to sustainability. Your rewards will ship soon.</p>
                <button onClick={() => setCurrentTab('home')} className="w-full max-w-xs bg-[#F40009] text-white py-4 rounded-full font-bold">
                  Back to Home
                </button>
              </div>
            </PageWrapper>
          )}

          {currentTab === 'mission' && (
            <PageWrapper key="mission">
              <div className="text-center">
                <div className="relative inline-block mb-6 w-full">
                  <img src="https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&q=80&w=400" className="w-full rounded-2xl grayscale hover:grayscale-0 transition-all duration-500" alt="World Without Waste" />
                  <div className="absolute inset-0 bg-[#F40009]/20 rounded-2xl flex items-center justify-center">
                    <h2 className="text-white text-3xl font-black italic">Real Magic</h2>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">Partner to Collect</h3>
                <p className="text-sm text-gray-500 leading-relaxed text-left bg-white p-6 rounded-2xl border border-gray-100">
                  By 2035, The Coca-Cola Company aims to achieve a <span className="text-[#F40009] font-bold">75% collection efficiency</span>. 
                  Our technology ensures that every Polyethylene Terephthalate bottle is verified at the point of disposal, 
                  securing a high-purity supply for our 40% recycled content goals.
                </p>
              </div>
            </PageWrapper>
          )}
        </AnimatePresence>
      </div>

      {/* Pledge Modal */}
      {pledgeModal && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4" onClick={() => setPledgeModal(null)}>
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-t-2xl sm:rounded-2xl p-6 w-full max-w-md max-h-[80vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg">{pledgeModal.name}</h3>
              <button onClick={() => setPledgeModal(null)} className="p-1"><X size={24} /></button>
            </div>
            <p className="text-sm text-gray-500 mb-2">{pledgeModal.desc}</p>
            {pledgeModal.partner && (
              <div className="mb-3">
                <p className="text-xs font-bold text-[#F40009] uppercase mb-1">Partner</p>
                <p className="text-sm font-semibold text-gray-800">{pledgeModal.partner}</p>
                <p className="text-xs text-gray-600 mt-0.5">{pledgeModal.partnerBio}</p>
              </div>
            )}
            {pledgeModal.activities && (
              <div className="mb-3">
                <p className="text-xs font-bold text-gray-500 uppercase mb-1">What they do</p>
                <p className="text-sm text-gray-700">{pledgeModal.activities}</p>
              </div>
            )}
            {pledgeModal.communityGives && (
              <div className="mb-3">
                <p className="text-xs font-bold text-gray-500 uppercase mb-1">What Coca-Cola gives the community</p>
                <p className="text-sm text-gray-700">{pledgeModal.communityGives}</p>
              </div>
            )}
            <div className="mb-4">
              <p className="text-xs font-bold text-gray-500 uppercase mb-1">Your credits fund</p>
              <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">{pledgeModal.detail}</p>
            </div>
            <p className="text-sm font-medium mb-2">How many credits to pledge?</p>
            <div className="flex gap-2 mb-4">
              {[25, 50, 100, 200, 500].map((amt) => (
                <button
                  key={amt}
                  onClick={() => setPledgeAmount(amt)}
                  className={`flex-1 py-2 rounded-lg text-sm font-bold ${pledgeAmount === amt ? 'bg-[#F40009] text-white' : 'bg-gray-100 text-gray-600'}`}
                >
                  {amt}
                </button>
              ))}
            </div>
            <input
              type="number"
              min={1}
              max={points}
              value={pledgeAmount}
              onChange={(e) => setPledgeAmount(Math.min(points, Math.max(1, parseInt(e.target.value) || 1)))}
              className="w-full border border-gray-200 rounded-lg px-4 py-3 mb-4"
            />
            <p className="text-xs text-gray-400 mb-4">Your balance: {points} credits</p>
            <button
              onClick={handlePledge}
              disabled={pledgeAmount > points || pledgeAmount < 1}
              className="w-full bg-[#F40009] text-white py-3 rounded-xl font-bold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Pledge {pledgeAmount} Credits
            </button>
          </motion.div>
        </div>
      )}

      {/* Navigation */}
      <div className="h-20 bg-white border-t border-gray-100 flex items-center justify-around px-4 shrink-0 shadow-inner">
        {[
          { id: 'home', icon: Home, label: 'Home' },
          { id: 'scan', icon: Camera, label: 'Scan' },
          { id: 'rewards', icon: Gift, label: 'Rewards' },
          { id: 'mission', icon: Shield, label: 'Mission' }
        ].map((tab) => (
          <button key={tab.id} onClick={() => setCurrentTab(tab.id)} className={`flex flex-col items-center gap-1 ${currentTab === tab.id ? 'text-[#F40009]' : 'text-gray-300'}`}>
            <tab.icon size={20} fill={currentTab === tab.id ? 'currentColor' : 'none'} />
            <span className="text-[10px] font-bold uppercase tracking-tighter">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Account footer */}
      <div className="bg-white border-t border-gray-100 px-4 py-3 flex flex-wrap items-center justify-center gap-4 shrink-0">
        {!orgName && (
          <button
            onClick={() => setCurrentTab('org-setup')}
            className="flex items-center gap-2 text-gray-600 hover:text-[#F40009] text-sm font-medium transition-colors"
          >
            <Building2 size={16} />
            Connect school or corporation
          </button>
        )}
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-gray-500 hover:text-[#F40009] text-sm font-medium transition-colors"
        >
          <LogOut size={16} />
          Log out
        </button>
      </div>
    </div>
  );
};

export default App;
