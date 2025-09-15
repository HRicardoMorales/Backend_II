
const passport = require('passport');

const ensureAuth = passport.authenticate('jwt', { session: false, failWithError: true });

const requireRole = (...roles) => (req, res, next) => {
    if (!req.user) return res.status(401).json({ status: 'error', error: 'No autenticado' });
    if (!roles.includes(req.user.role))
        return res.status(403).json({ status: 'error', error: 'No autorizado' });
    next();
};

module.exports = { ensureAuth, requireRole };
