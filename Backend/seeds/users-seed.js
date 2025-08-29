export async function seed(knex) {
  // Deletes ALL existing entries
  await knex("users").del();

  // Inserts sample entries
  await knex("users").insert([
    { name: "Alice", email: "alice@example.com", phone: "0712345678", password: "hashed_pwd", role: "customer" },
    { name: "Bob", email: "bob@example.com", phone: "0723456789", password: "hashed_pwd", role: "admin" }
  ]);
}
