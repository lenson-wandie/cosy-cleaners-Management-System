export async function up(knex) {
    return knex.schema.createTable('order_items', table => {
        table.increments('id').primary();
        table.integer('order_id').unsigned().references('id').inTable('orders').onDelete('CASCADE');
        table.integer('service_id').unsigned().references('id').inTable('services');
        table.decimal('quantity', 8, 2).defaultTo(1); // weight in kg or item count
        table.decimal('unit_price', 10, 2).notNullable();
        table.decimal('total_price', 10, 2).notNullable();
        table.text('notes');
        table.timestamps(true, true);
    });
}
export async function down(knex) { 
    return knex.schema.dropTableIfExists('order_items');
}