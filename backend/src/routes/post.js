const express = require('express');
const router = express.Router();
const auth = require('../middleware/authmiddleware');
const {createPost} = require('../controllers/post');
router.post('/create',auth(['coach','club']), createPost);
module.exports = router;