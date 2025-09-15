require('dotenv').config();
const express = require('express');
const { create } = require('express-handlebars');
const mongoose = require('mongoose');
const path = require('path');
const cookieParser = require('cookie-parser');
const passport = require('passport');

const productsRouter = require('./src/routes/products.router');
const cartsRouter = require('./src/routes/carts.router');
const viewsRouter = require('./src/routes/views.router');
const sessionsRouter = require('./src/routes/sessions.router');
const usersRouter = require('./src/routes/users.router');

const initPassport = require('./src/config/passport.config');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const hbs = create({ });
app.engine('handlebars', hbs.engine);
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'src', 'views'));

const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/ecommerce';
mongoose.connect(mongoUri).then(() => {
    console.log('✅ Mongo conectado');

    initPassport(process.env.JWT_SECRET || 'devsecret');
    app.use(passport.initialize());

    app.use('/api/products', productsRouter);
    app.use('/api/carts', cartsRouter);
    app.use('/', viewsRouter);

    app.use('/api/sessions', sessionsRouter);
    app.use('/api/users', usersRouter);

    const PORT = process.env.PORT || 8080;
    app.listen(PORT, () => console.log(`🚀 http://localhost:${PORT}`));
}).catch(err => {
    console.error('❌ Error conectando a MongoDB:', err.message);
    process.exit(1);
});


