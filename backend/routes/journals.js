const express = require('express');
const router = express.Router();
const {
  getJournals,
  getJournal,
  createJournal,
  updateJournal,
  deleteJournal
} = require('../controllers/journalController');
const auth = require('../middleware/auth');

// All journal routes are protected
router.use(auth);

router.route('/')
  .get(getJournals)
  .post(createJournal);

router.route('/:id')
  .get(getJournal)
  .put(updateJournal)
  .delete(deleteJournal);

module.exports = router;