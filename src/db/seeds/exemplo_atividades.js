export async function seed(knex) {
  await knex('atividades').del();
  await knex('atividades').insert([
    {
      nome: 'Estudar Knex',
      descricao: 'Aprender migrations e seeds do Knex.js',
      data_entrega: '2026-06-15',
      status: 'a fazer'
    },
    {
      nome: 'Criar CRUD',
      descricao: 'Desenvolver API CRUD para atividades',
      data_entrega: '2026-06-20',
      status: 'a fazer'
      
    },
    {
      nome: 'Avaliação do Segundo Bimestre - Linguagem de Programação para Web I (Javascript)',
      descricao: 'Codificar aplicação usando API REST que implementa CRUD de uma tabela em banco de dados MySQL',
      data_entrega: '2026-06-16',
      status: 'a fazer'
    }
  ]);

}