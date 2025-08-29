import db from '../Config/DB.js';
import bcrypt from 'bcryptjs';

class User {
static async create(userData) {
    const { password, ...otherData } = userData;
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const [user] = await db('users')
    .insert({ ...otherData, password: hashedPassword })
    .returning(['id', 'first_name', 'last_name', 'email', 'phone', 'address', 'role']);
    
    return user;
}

static async findByEmail(email) {
    return await db('users').where('email', email).first();
}

static async findById(id) {
    return await db('users')
    .where('id', id)
    .select('id', 'first_name', 'last_name', 'email', 'phone', 'address', 'role')
    .first();
}

static async update(id, userData) {
    return await db('users')
    .where('id', id)
    .update({ ...userData, updated_at: new Date() });
}

static async verifyPassword(password, hashedPassword) {
    return await bcrypt.compare(password, hashedPassword);
}

static async getCustomersCount() {
    const result = await db('users').where('role', 'customer').count('* as count').first();
    return parseInt(result.count);
}
}

export default User;