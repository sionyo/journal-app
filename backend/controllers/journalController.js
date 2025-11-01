const Journal = require('../models/Journal');

// @desc    Get user's journals
// @route   GET /api/journals
// @access  Private
const getJournals = async (req, res) => {
  try {
    const journals = await Journal.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(journals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single journal
// @route   GET /api/journals/:id
// @access  Private
const getJournal = async (req, res) => {
  try {
    const journal = await Journal.findOne({ 
      _id: req.params.id, 
      user: req.user._id 
    });
    
    if (!journal) {
      return res.status(404).json({ message: 'Journal not found' });
    }
    
    res.json(journal);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a journal
// @route   POST /api/journals
// @access  Private
const createJournal = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content are required' });
    }

    const journal = new Journal({
      title,
      content,
      user: req.user._id
    });

    const createdJournal = await journal.save();
    res.status(201).json(createdJournal);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update a journal
// @route   PUT /api/journals/:id
// @access  Private
const updateJournal = async (req, res) => {
  try {
    const { title, content } = req.body;
    
    const journal = await Journal.findOne({ 
      _id: req.params.id, 
      user: req.user._id 
    });

    if (!journal) {
      return res.status(404).json({ message: 'Journal not found' });
    }

    journal.title = title || journal.title;
    journal.content = content || journal.content;

    const updatedJournal = await journal.save();
    res.json(updatedJournal);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete a journal
// @route   DELETE /api/journals/:id
// @access  Private
const deleteJournal = async (req, res) => {
  try {
    const journal = await Journal.findOne({ 
      _id: req.params.id, 
      user: req.user._id 
    });

    if (!journal) {
      return res.status(404).json({ message: 'Journal not found' });
    }

    await Journal.deleteOne({ _id: req.params.id });
    res.json({ message: 'Journal removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getJournals,
  getJournal,
  createJournal,
  updateJournal,
  deleteJournal
};