import React, { createContext, useContext, useEffect, useState } from 'react';
import { RootStoreInstance } from '@store/RootStore';
import { createRootStore } from '@store/Store';

const RootStoreContext = createContext<RootStoreInstance | null>(null);

export const useStores = () => {
  const store = useContext(RootStoreContext);

  if (!store) {
    throw new Error('useStores должен быть внутри StoreProvider');
  }

  return store;
};

export const StoreProvider = ({ children }: { children: React.ReactNode }) => {
  const [store, setStore] = useState<RootStoreInstance | null>(null);

  useEffect(() => {
    setStore(createRootStore());
  }, []);

  if (!store) return null;

  return (
    <RootStoreContext.Provider value={store}>
      {children}
    </RootStoreContext.Provider>
  );
};
