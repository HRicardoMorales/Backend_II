
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/user.model');
const Cart = require('../models/cart.model');

const saltRounds = 10;

const register = async (req, res) => {
    try {
        const { first_name, last_name, email, age, password } = req.body;

        if (!first_name || !last_name || !email || !password) {
            return res.status(400).json({ status: 'error', error: 'Faltan campos' });
        }

        const exists = await User.findOne({ email });
        if (exists) return res.status(409).json({ status: 'error', error: 'Email ya registrado' });

        const hashed = bcrypt.hashSync(password, saltRounds);

        const cart = await Cart.create({ products: [] });

        const user = await User.create({
            first_name, last_name, email, age: Number(age) || 0,
            password: hashed,
            cart: cart._id
        });

        return res.status(201).json({ status: 'success', payload: { _id: user._id, email: user.email } });
    } catch (err) {
        return res.status(500).json({ status: 'error', error: err.message });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password)
            return res.status(400).json({ status: 'error', error: 'Faltan credenciales' });

        const user = await User.findOne({ email }).populate('cart');
        if (!user) return res.status(401).json({ status: 'error', error: 'Credenciales inválidas' });

        const ok = bcrypt.compareSync(password, user.password);
        if (!ok) return res.status(401).json({ status: 'error', error: 'Credenciales inválidas' });

        const payload = {
            user: {
                _id: user._id,
                email: user.email,
                role: user.role,
                first_name: user.first_name,
                last_name: user.last_name,
                cart: user.cart?._id
            }
        };

        const token = jwt.sign(payload, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRES || '1d'
        });

        res.cookie('jwt', token, {
            httpOnly: true,
            sameSite: 'lax',
            maxAge: 24 * 60 * 60 * 1000 
        });

        return res.json({ status: 'success', token, payload: payload.user });
    } catch (err) {
        return res.status(500).json({ status: 'error', error: err.message });
    }
};

const current = async (req, res) => {
    return res.json({ status: 'success', payload: req.user });
};

const logout = async (_req, res) => {
    res.clearCookie('jwt');
    return res.json({ status: 'success', message: 'Logout ok' });
};

module.exports = { register, login, current, logout };
