import { Request, Response } from "express";
import Mesa from "../models/Mesa";

export class MesaController {
  /*
  Criar Mesa
  */
  static async criar(req: Request, res: Response) {
    try {
      const { numero, capacidade, localizacao } = req.body;

      const mesaExistente = await Mesa.findOne({ numero });
      if (mesaExistente) {
        return res.status(400).json({
          erro: "Já existe uma mesa cadastrada com este número",
        });
      }

      const mesa = await Mesa.create({
        numero,
        capacidade,
        localizacao,
      });

      return res.status(201).json(mesa);
    } catch (error) {
      return res.status(500).json({
        erro: "Erro ao criar mesa",
      });
    }
  }

  /*
  Listagem Geral
  */
  static async listar(req: Request, res: Response) {
    try {
      const mesas = await Mesa.find();
      return res.json(mesas);
    } catch (error) {
      return res.status(500).json({
        erro: "Erro ao listar mesas",
      });
    }
  }

  /*
  Busca Individual (por ID)
  */
  static async buscarPorId(req: Request, res: Response) {
    try {
      const mesa = await Mesa.findById(req.params.id);
      if (!mesa) {
        return res.status(404).json({
          erro: "Mesa não encontrada",
        });
      }
      return res.json(mesa);
    } catch (error) {
      return res.status(500).json({
        erro: "Erro ao buscar mesa",
      });
    }
  }

  /*
  Listagem por Quantidade de Assentos (Capacidade)
  */
  static async listarPorCapacidade(req: Request, res: Response) {
    try {
      const { capacidade } = req.params;
      const mesas = await Mesa.find({ capacidade: Number(capacidade) });
      return res.json(mesas);
    } catch (error) {
      return res.status(500).json({
        erro: "Erro ao listar mesas por capacidade",
      });
    }
  }

  /*
  Atualizar
  */
  static async atualizar(req: Request, res: Response) {
    try {
      const { numero, capacidade, localizacao } = req.body;

      const mesa = await Mesa.findByIdAndUpdate(
        req.params.id,
        {
          numero,
          capacidade,
          localizacao,
        },
        { new: true, runValidators: true }
      );

      if (!mesa) {
        return res.status(404).json({
          erro: "Mesa não encontrada",
        });
      }

      return res.json(mesa);
    } catch (error) {
      return res.status(500).json({
        erro: "Erro ao atualizar mesa",
      });
    }
  }

  /*
  Deletar
  */
  static async deletar(req: Request, res: Response) {
    try {
      const mesa = await Mesa.findByIdAndDelete(req.params.id);
      if (!mesa) {
        return res.status(404).json({
          erro: "Mesa não encontrada",
        });
      }

      return res.json({
        mensagem: "Mesa removida com sucesso",
      });
    } catch (error) {
      return res.status(500).json({
        erro: "Erro ao deletar mesa",
      });
    }
  }
}