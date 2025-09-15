
const passport = require('passport');
const { Strategy: JwtStrategy, ExtractJwt } = require('passport-jwt');

const cookieExtractor = (req) => {
    if (req && req.cookies) return req.cookies['jwt'];
    return null;
};

const fromCookieOrHeader = ExtractJwt.fromExtractors([
    cookieExtractor,
    ExtractJwt.fromAuthHeaderAsBearerToken(),
]);

module.exports = (secret) => {
    passport.use('jwt', new JwtStrategy({
        jwtFromRequest: fromCookieOrHeader,
        secretOrKey: secret
    }, async (jwtPayload, done) => {
        try {
            return done(null, jwtPayload.user);
        } catch (err) {
            return done(err);
        }
    }));

    return passport;
};
