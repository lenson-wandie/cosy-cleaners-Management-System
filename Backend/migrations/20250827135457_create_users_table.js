// migrations/20250827160000_create_users_table.js

export async function up(knex) {
    return knex.schema.createTable("users", (table) => {
      table.increments("id").primary();          // Auto-increment ID
      table.string("name").notNullable();        // Full name
      table.string("email").notNullable().unique(); // Unique email
      table.string("phone").notNullable().unique(); // Phone for laundry updates
      table.string("password").notNullable();    // Password (hashed)
      table.enum("role", ["customer", "admin", "staff"]).defaultTo("customer"); // Roles
      table.timestamps(true, true);              // created_at & updated_at
    });
}
export async function down(knex) {
    return knex.schema.dropTableIfExists("users");
}
