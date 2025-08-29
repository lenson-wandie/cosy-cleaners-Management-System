export async function up(knex) {
    return knex.schema.createTable('orders', table => {
        table.increments('id').primary();
        table.string('order_number').unique().notNullable();
        table.integer('user_id').unsigned().references('id').inTable('users');
        table.string('status').defaultTo('pending'); // pending, picked_up, processing, ready, delivered, cancelled
        table.decimal('total_weight', 8, 2);
        table.integer('total_items').defaultTo(0);
        table.decimal('subtotal', 10, 2).defaultTo(0);
        table.decimal('tax_amount', 10, 2).defaultTo(0);
        table.decimal('total_amount', 10, 2).defaultTo(0);
        table.text('special_instructions');
        table.timestamp('pickup_date');
        table.timestamp('delivery_date');
        table.text('pickup_address');
        table.text('delivery_address');
        table.timestamps(true, true);
    });
}

export async function down(knex) {
    return knex.schema.dropTableIfExists('orders');
}