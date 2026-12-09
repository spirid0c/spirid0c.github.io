import React, { createContext, useContext, useState } from 'react';
import type { MscTrack } from '../types';

export type LensId = 'all' | MscTrack;

interface MscLensContextValue {
  activeLens: LensId;
  setActiveLens: React.Dispatch<React.SetStateAction<LensId>>;
}

const MscLensContext = createContext<MscLensContextValue | undefined>(undefined);

export const MscLensProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeLens, setActiveLens] = useState<LensId>('all');
  return (
    <MscLensContext.Provider value={{ activeLens, setActiveLens }}>
      {children}
    </MscLensContext.Provider>
  );
};

export function useMscLens(): MscLensContextValue {
  const ctx = useContext(MscLensContext);
  if (!ctx) throw new Error('useMscLens must be used inside MscLensProvider');
  return ctx;
}
