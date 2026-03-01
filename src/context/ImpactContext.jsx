import { createContext, useContext, useState, useCallback } from 'react';

const ImpactContext = createContext(null);

const INITIAL_POINTS = 127;

export function ImpactProvider({ children }) {
  // Auth & onboarding
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [locationGranted, setLocationGranted] = useState(false);
  const [userLocation, setUserLocation] = useState(null);

  // Impact Points (synced across Dashboard, Scan, Rewards)
  const [impactPoints, setImpactPoints] = useState(INITIAL_POINTS);

  // Dashboard KPIs
  const [totalPetDiverted, setTotalPetDiverted] = useState(2847);
  const [ppClosuresVerified, setPpClosuresVerified] = useState(1923);
  const [collectionRate, setCollectionRate] = useState(62.4);

  // Event pledge tracking
  const [eventPledgeAmount, setEventPledgeAmount] = useState(0);

  const [auditLog, setAuditLog] = useState([
    { id: 'TCCC-MQ2K9X-4F1A2B3C', material: 'PET', timestamp: '2025-02-28T10:32:00Z' },
    { id: 'TCCC-MQ2K8W-7E9D4C5B', material: 'Aluminum', timestamp: '2025-02-28T09:15:00Z' },
    { id: 'TCCC-MQ2K7V-1A2B3C4D', material: 'PET', timestamp: '2025-02-27T16:45:00Z' },
  ]);

  const addToAuditLog = useCallback((entry) => {
    setAuditLog((prev) => [entry, ...prev]);
  }, []);

  const addPoints = useCallback((amount) => {
    setImpactPoints((prev) => prev + amount);
  }, []);

  const deductPoints = useCallback((amount) => {
    setImpactPoints((prev) => Math.max(0, prev - amount));
  }, []);

  const addPetDiverted = useCallback((amount = 1) => {
    setTotalPetDiverted((prev) => prev + amount);
  }, []);

  const addPpClosure = useCallback((amount = 1) => {
    setPpClosuresVerified((prev) => prev + amount);
  }, []);

  const updateCollectionRate = useCallback((rate) => {
    setCollectionRate((prev) => Math.min(100, rate));
  }, []);

  const login = useCallback(() => {
    setIsLoggedIn(true);
  }, []);

  const grantLocation = useCallback((granted = true) => {
    setLocationGranted(true);
    if (granted) setUserLocation('Tuscaloosa, AL');
  }, []);

  const pledgeToEvent = useCallback((amount) => {
    if (amount <= impactPoints) {
      setImpactPoints((prev) => Math.max(0, prev - amount));
      setEventPledgeAmount((prev) => prev + amount);
    }
  }, [impactPoints]);

  const value = {
    isLoggedIn,
    login,
    locationGranted,
    grantLocation,
    userLocation,
    impactPoints,
    setImpactPoints,
    addPoints,
    deductPoints,
    totalPetDiverted,
    setTotalPetDiverted,
    addPetDiverted,
    ppClosuresVerified,
    setPpClosuresVerified,
    addPpClosure,
    collectionRate,
    setCollectionRate,
    updateCollectionRate,
    eventPledgeAmount,
    pledgeToEvent,
    auditLog,
    setAuditLog,
    addToAuditLog,
  };

  return (
    <ImpactContext.Provider value={value}>
      {children}
    </ImpactContext.Provider>
  );
}

export function useImpact() {
  const ctx = useContext(ImpactContext);
  if (!ctx) throw new Error('useImpact must be used within ImpactProvider');
  return ctx;
}
