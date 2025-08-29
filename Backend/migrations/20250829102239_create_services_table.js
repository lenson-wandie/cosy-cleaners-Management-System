
export async function up(knex) {
    return knex.schema.createTable("services", (table) => {
      table.increments("id").primary();          // Auto-increment ID
      table.string("name").notNullable().unique(); // Unique service name
      table.text("description");                  // Service description
      table.decimal('price_per_kg', 10, 2);
      table.decimal('price_per_item', 10, 2);
      table.string('pricing_type').defaultTo('per_kg'); // per_kg, per_item, fixed
      table.integer('estimated_hours').defaultTo(24);
      table.boolean('active').defaultTo(true);
      table.timestamps(true, true);              // created_at & updated_at
    });
}

export async function down(knex) {
    return knex.schema.dropTable('services');
  };