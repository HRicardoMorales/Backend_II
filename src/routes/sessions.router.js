
const { Router } = require('express');
const passport = require('passport');
const { register, login, current, logout } = require('../controllers/sessions.controller');

const router = Router();

router.post('/register', register);
router.post('/login', login);


router.get('/current',
    passport.authenticate('jwt', { session: false, failWithError: true }),
    current
);

router.post('/logout', logout);

module.exports = router;
