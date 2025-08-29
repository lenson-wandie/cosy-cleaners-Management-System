export async function up(knex) {
    return knex.schema.createTable('order_items', table => {
        return knex.schema.createTable('payments', table => {
            table.increments('id').primary();
            table.integer('order_id').unsigned().references('id').inTable('orders');
            table.decimal('amount', 10, 2).notNullable();
            table.string('payment_method'); // cash, card, mobile_money
            table.string('transaction_id');
            table.string('status').defaultTo('pending'); // pending, completed, failed, refunded
            table.timestamp('paid_at');
            table.timestamps(true, true);
        });
    });
}

export async function down(knex) { 
    return knex.schema.dropTableIfExists('order_items');
}