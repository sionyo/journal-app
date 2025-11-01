import  { useState } from 'react';
import { useJournalContext } from '../hooks/useJournalContext';

const JournalForm = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const { dispatch, authFetch } = useJournalContext();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      alert('Please fill in both title and content');
      return;
    }

    try {
      const response = await authFetch('http://localhost:5000/api/journals', {
        method: 'POST',
        body: JSON.stringify({ title, content }),
      });
      
      const data = await response.json();
      dispatch({ type: 'ADD_JOURNAL', payload: data });
      
      // Clear form
      setTitle('');
      setContent('');
    } catch (error) {
      console.error('Error creating journal:', error);
    }
  };

  return (
    <div className="journal-form">
      <h2>New Gratitude Entry</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="text"
            placeholder="What are you grateful for?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="form-input"
          />
        </div>
        
        <div className="form-group">
          <textarea
            placeholder="Describe your gratitude..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="form-textarea"
            rows="6"
          />
        </div>
        
        <button type="submit" className="btn btn-primary">
          Save Gratitude
        </button>
      </form>
    </div>
  );
};

export default JournalForm;