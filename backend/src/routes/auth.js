const express = require('express');
const router = express.Router();
const {registerUser, login} = require('../controllers/user');

console.log(registerUser);
router.post('/register', registerUser);
router.post('/login', login);
router.get('/protected', (req, res) => res.json({ message: 'Protected route accessed successfully' }));
module.exports = router;