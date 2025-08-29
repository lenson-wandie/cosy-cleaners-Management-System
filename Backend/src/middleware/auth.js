import jwt from 'jsonwebtoken'
import {secret} from '../Config/jwtConfig.js'

const authenticateToken = (req, res, next) => {
const authHeader = req.headers['authorization'];
const token = authHeader && authHeader.split(' ')[1];

if (!token) {
    return res.status(401).json({ error: 'Access token required' });
}

jwt.verify(token, secret, (err, user) => {
    if (err) {
    return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
});
};

const requireRole = (...roles) => {
return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
    return res.status(403).json({ error: 'Insufficient permissions' });
    }
    next();
};
};

export { authenticateToken, requireRole };