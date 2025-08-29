export async function up(knex) {
    return knex.schema.table("users", (table) => {
      table.string("location").after("phone"); // New location column
    })
}

export async function down(knex) {
    return knex.schema.table("users", (table) => {
        table.dropColumn("location"); // Remove location column
        })
    
}
