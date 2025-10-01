import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux';
import { useEffect, useState } from 'react';
import type { RootState, AppDispatch } from './store';

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export const useElectronAPI = () => {
  const [api, setApi] = useState(window.electronAPI);

  useEffect(() => {
    if (window.electronAPI) {
      setApi(window.electronAPI);
      return;
    }

    const handleReady = () => {
      setApi(window.electronAPI);
    };

    window.addEventListener('electron-api-ready', handleReady);
    return () => {
      window.removeEventListener('electron-api-ready', handleReady);
    };
  }, []);

  return api;
};