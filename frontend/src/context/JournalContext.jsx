import React, { createContext, useReducer, useContext } from 'react';
import { useAuthContext } from '../hooks/useAuthContext';

const JournalContext = createContext();

const journalReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_JOURNALS':
      return { ...state, journals: action.payload, loading: false, fetched: true };
    case 'ADD_JOURNAL':
      return { ...state, journals: [action.payload, ...state.journals] };
    case 'UPDATE_JOURNAL':
      return {
        ...state,
        journals: state.journals.map(j => j._id === action.payload._id ? action.payload : j)
      };
    case 'DELETE_JOURNAL':
      return {
        ...state,
        journals: state.journals.filter(j => j._id !== action.payload)
      };
    case 'RESET_FETCHED':
      return { ...state, fetched: false };
    default:
      return state;
  }
};

const initialState = {
  journals: [],
  loading: false,
  fetched: false // Add this to track if we've already fetched
};

export const JournalProvider = ({ children }) => {
  const [state, dispatch] = useReducer(journalReducer, initialState);
  const { token } = useAuthContext();

  const value = {
    ...state,
    dispatch,
    token
  };

  return (
    <JournalContext.Provider value={value}>
      {children}
    </JournalContext.Provider>
  );
};

export { JournalContext };