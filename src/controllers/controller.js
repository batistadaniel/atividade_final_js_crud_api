import db from '../db/connection.js';

class Controller {
  async listar(req, res) {
    try {
      const atividades = await db('atividades');
      res.json(atividades);
    } catch (error) {
      res.status(500).json({
        erro: error.message
      });
    }
  }
  
  async buscar(req, res) {
    try {
      const { id } = req.params;
      const atividade = await db('atividades')
        .where({ id })
        .first();

      if (!atividade) {
        return res.status(404).json({
          mensagem: 'Atividade não encontrada'
        });
      }
      res.json(atividade);
    } catch (error) {
      res.status(500).json({
        erro: error.message
      });
    }
  }

  async criar(req, res) {
    try {
      const { nome, descricao, data_entrega, status } = req.body;

      if (!nome || !descricao || !data_entrega) {
        return res.status(400).json({
          mensagem: 'Nome, descricao e data de entrega são obrigatórios'
        });
      }
      await db('atividades').insert({
        nome,
        descricao,
        data_entrega,
        status: status || 'a fazer'
      });
      res.status(201).json({
        mensagem: 'Atividade criada com sucesso'
      });
    } catch (error) {
      res.status(500).json({
        erro: error.message
      });
    }
  }

  async atualizar(req, res) {
    try {
      const { id } = req.params;
      const { nome, descricao, data_entrega, status } = req.body;
      const atividadeExiste = await db('atividades')
        .where({ id })
        .first();

      if (!atividadeExiste) {
        return res.status(404).json({
          mensagem: 'Atividade não encontrada'
        });
      }
      const dados = {};

      if (nome) dados.nome = nome;
      if (descricao) dados.descricao = descricao;
      if (data_entrega) dados.data_entrega = data_entrega;
      if (status) dados.status = status;

      await db('atividades')
        .where({ id })
        .update(dados);

      res.json({
        mensagem: 'Atividade atualizada'
      });
    } catch (error) {
      res.status(500).json({
        erro: error.message
      });
    }
  }

  async deletar(req, res) {
    try {
      const { id } = req.params;
      const atividadeExiste = await db('atividades')
        .where({ id })
        .first();

      if (!atividadeExiste) {
        return res.status(404).json({
          mensagem: 'Atividade não encontrada'
        });
      }

      await db('atividades')
        .where({ id })
        .del();

      res.json({
        mensagem: 'Atividade deletada'
      });
    } catch (error) {
      res.status(500).json({
        erro: error.message
      });
    }
  }
}

export default new Controller();