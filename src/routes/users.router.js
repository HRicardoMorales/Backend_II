
const { Router } = require('express');
const { ensureAuth, requireRole } = require('../middlewares/auth');
const {
    listUsers, getUserById, createUser, updateUser, deleteUser
} = require('../controllers/users.controller');

const router = Router();


router.get('/', ensureAuth, requireRole('admin'), listUsers);
router.get('/:uid', ensureAuth, requireRole('admin'), getUserById);
router.post('/', ensureAuth, requireRole('admin'), createUser);
router.put('/:uid', ensureAuth, requireRole('admin'), updateUser);
router.delete('/:uid', ensureAuth, requireRole('admin'), deleteUser);

module.exports = router;
