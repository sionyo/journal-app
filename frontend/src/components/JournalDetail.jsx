import { useState } from 'react';
import { useJournalContext } from '../hooks/useJournalContext';

const JournalDetail = ({ journal }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(journal?.title || '');
  const [editContent, setEditContent] = useState(journal?.content || '');
  const { dispatch, authFetch } = useJournalContext();

  // Safe date formatting
  const formatDate = (dateString) => {
    if (!dateString) return 'Date not available';
    try {
      const date = new Date(dateString);
      return isNaN(date.getTime()) ? 'Invalid date' : date.toLocaleDateString();
    } catch (error) {
      return 'Date error';
    }
  };

  if (!journal) return null;

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this journal?')) {
      try {
        await authFetch(`http://localhost:5000/api/journals/${journal._id}`, {
          method: 'DELETE',
        });
        dispatch({ type: 'DELETE_JOURNAL', payload: journal._id });
      } catch (error) {
        console.error('Error deleting journal:', error);
      }
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
    setEditTitle(journal.title || '');
    setEditContent(journal.content || '');
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditTitle(journal.title || '');
    setEditContent(journal.content || '');
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!editTitle.trim() || !editContent.trim()) {
      alert('Please fill in both title and content');
      return;
    }

    try {
      const response = await authFetch(`http://localhost:5000/api/journals/${journal._id}`, {
        method: 'PUT',
        body: JSON.stringify({ title: editTitle, content: editContent }),
      });
      
      const data = await response.json();
      dispatch({ type: 'UPDATE_JOURNAL', payload: data });
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating journal:', error);
    }
  };

  if (isEditing) {
    return (
      <div className="journal-card editing">
        <form onSubmit={handleUpdate}>
          <div className="form-group">
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="form-input"
              placeholder="Title"
            />
          </div>
          <div className="form-group">
            <textarea
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              className="form-textarea"
              rows="4"
              placeholder="Content"
            />
          </div>
          <div className="journal-actions">
            <button type="submit" className="btn btn-primary">
              Save
            </button>
            <button type="button" onClick={handleCancel} className="btn btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="journal-card">
      <div className="journal-card-header">
        <h3>{journal.title || 'No Title'}</h3>
        <div className="journal-actions">
          <button onClick={handleEdit} className="btn btn-edit">
            Edit
          </button>
          <button onClick={handleDelete} className="btn btn-delete">
            Delete
          </button>
        </div>
      </div>
      
      <p className="journal-content">{journal.content || 'No content'}</p>
      
      <div className="journal-date">
        {formatDate(journal.createdAt)}
      </div>
    </div>
  );
};

export default JournalDetail;