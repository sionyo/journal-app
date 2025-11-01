import React, { useEffect } from 'react';
import { useJournalContext } from '../hooks/useJournalContext';
import { useAuthContext } from '../hooks/useAuthContext';
import Navbar from '../components/Navbar';
import JournalForm from '../components/JournalForm';
import JournalDetail from '../components/JournalDetail';

const Home = () => {
  const { journals, loading, fetched, dispatch, authFetch } = useJournalContext();
  const { user, isAuthenticated } = useAuthContext();

  // Fetch user's journals only when authenticated and not already fetched
  useEffect(() => {
    if (!isAuthenticated || fetched) return;

    const fetchJournals = async () => {
      dispatch({ type: 'SET_LOADING', payload: true });
      try {
        const response = await authFetch('http://localhost:5000/api/journals');
        
        if (!response.ok) {
          throw new Error('Failed to fetch journals');
        }
        
        const data = await response.json();
        dispatch({ type: 'SET_JOURNALS', payload: data });
      } catch (error) {
        console.error('Error fetching journals:', error);
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    };

    fetchJournals();
  }, [isAuthenticated, fetched, authFetch, dispatch]);

  return (
    <div className="home-page">
      <Navbar />
      
      <div className="page-content">
        <div className="content-section">
          <JournalForm />
        </div>

        <div className="content-section">
          <div className="journal-list">
            <h2>
              {user?.username}'s Gratitude Journals ({journals.length})
            </h2>
            
            {loading && <div className="loading">Loading journals...</div>}
            
            {!loading && journals.length === 0 && !fetched && (
              <div className="no-journals">
                No journals yet. Start by writing your first gratitude entry!
              </div>
            )}
            
            {!loading && journals.length === 0 && fetched && (
              <div className="no-journals">
                No journals found. Create your first gratitude entry!
              </div>
            )}
            
            <div className="journals-container">
              {journals.map(journal => (
                <JournalDetail key={journal._id} journal={journal} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;