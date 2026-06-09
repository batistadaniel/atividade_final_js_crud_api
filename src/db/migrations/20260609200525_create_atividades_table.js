export async function up(knex) {
  await knex.schema.createTable('atividades', table => {
    table.increments('id').primary();
    table.string('nome', 120).notNullable();
    table.text('descricao').notNullable();
    table.date('data_entrega').notNullable();
    table
      .enum('status', ['a fazer', 'feito'])
      .notNullable()
      .defaultTo('a fazer');
  });
}

export async function down(knex) {
  await knex.schema.dropTable('atividades');
}