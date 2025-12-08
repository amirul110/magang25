import { Knex } from "knex";

// Nama Lama vs Nama Baru
const OLD_TABLE_NAME = "departments_features";
const NEW_TABLE_NAME = "departments";

export async function up(knex: Knex): Promise<void> {
  // Perintah untuk mengganti nama tabel
  return knex.schema.renameTable(OLD_TABLE_NAME, NEW_TABLE_NAME);
}

export async function down(knex: Knex): Promise<void> {
  // Kalau di-rollback, kembalikan ke nama lama
  return knex.schema.renameTable(NEW_TABLE_NAME, OLD_TABLE_NAME);
}
