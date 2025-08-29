import Joi from 'joi';

const validate = (schema) => {
return (req, res, next) => {
    const { error } = schema.validate(req.body);
    if (error) {
    return res.status(400).json({ 
        error: 'Validation error', 
        details: error.details.map(d => d.message)
    });
    }
    next();
};
};

// Validation schemas
const schemas = {
register: Joi.object({
    first_name: Joi.string().min(2).max(50).required(),
    last_name: Joi.string().min(2).max(50).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    phone: Joi.string().optional(),
    address: Joi.string().optional()
}),

login: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
}),

createOrder: Joi.object({
    items: Joi.array().items(
    Joi.object({
        service_id: Joi.number().integer().required(),
        quantity: Joi.number().positive().required(),
        notes: Joi.string().optional()
    })
    ).min(1).required(),
    special_instructions: Joi.string().optional(),
    pickup_date: Joi.date().optional(),
    pickup_address: Joi.string().optional(),
    delivery_address: Joi.string().optional()
}),

createService: Joi.object({
    name: Joi.string().min(2).max(100).required(),
    description: Joi.string().optional(),
    price_per_kg: Joi.number().positive().optional(),
    price_per_item: Joi.number().positive().optional(),
    pricing_type: Joi.string().valid('per_kg', 'per_item', 'fixed').default('per_kg'),
    estimated_hours: Joi.number().integer().positive().default(24)
})
};

export { validate, schemas };