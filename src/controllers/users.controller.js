
const bcrypt = require('bcrypt');
const User = require('../models/user.model');

const listUsers = async (_req, res) => {
    const users = await User.find().select('-password').lean();
    return res.json({ status: 'success', payload: users });
};

const getUserById = async (req, res) => {
    const user = await User.findById(req.params.uid).select('-password').lean();
    if (!user) return res.status(404).json({ status: 'error', error: 'No encontrado' });
    return res.json({ status: 'success', payload: user });
};

const createUser = async (req, res) => {
    const { first_name, last_name, email, age, password, role } = req.body;
    if (!first_name || !last_name || !email || !password)
        return res.status(400).json({ status: 'error', error: 'Faltan campos' });

    const exists = await User.findOne({ email });
    if (exists) return res.status(409).json({ status: 'error', error: 'Email ya registrado' });

    const hashed = bcrypt.hashSync(password, 10);
    const user = await User.create({ first_name, last_name, email, age, password: hashed, role });
    return res.status(201).json({ status: 'success', payload: { _id: user._id, email: user.email } });
};

const updateUser = async (req, res) => {
    const data = { ...req.body };
    if (data.password) data.password = bcrypt.hashSync(data.password, 10);
    const updated = await User.findByIdAndUpdate(req.params.uid, data, { new: true }).select('-password');
    if (!updated) return res.status(404).json({ status: 'error', error: 'No encontrado' });
    return res.json({ status: 'success', payload: updated });
};

const deleteUser = async (req, res) => {
    const del = await User.findByIdAndDelete(req.params.uid);
    if (!del) return res.status(404).json({ status: 'error', error: 'No encontrado' });
    return res.json({ status: 'success' });
};

module.exports = { listUsers, getUserById, createUser, updateUser, deleteUser };
