import { useContext, useCallback } from 'react';
import { JournalContext } from '../context/JournalContext';
import { useAuthContext } from '../hooks/useAuthContext';

export const useJournalContext = () => {
  const context = useContext(JournalContext);
  const { token } = useAuthContext();
  
  if (!context) {
    throw new Error('useJournalContext must be used within a JournalProvider');
  }

  // Use useCallback to prevent infinite re-renders
  const authFetch = useCallback((url, options = {}) => {
    return fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
        ...options.headers,
      },
    });
  }, [token]); // Add token as dependency

  return {
    ...context,
    authFetch
  };
};