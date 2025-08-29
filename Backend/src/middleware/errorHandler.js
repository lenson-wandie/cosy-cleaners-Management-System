const errorHandler = (err, req, res, next) => {
console.error(err.stack);

// Knex/Database errors
if (err.code === '23505') {
    return res.status(400).json({ error: 'Duplicate entry' });
}

// JWT errors
if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({ error: 'Invalid token' });
}

// Default error
res.status(500).json({ 
    error: process.env.NODE_ENV === 'production' 
    ? 'Internal server error' 
    : err.message 
});
};

const notFound = (req, res) => {    
res.status(404).json({ error: 'Route not found' });
};

export { errorHandler, notFound };