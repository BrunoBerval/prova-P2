import { Request, Response } from "express";

import Reserva from "../models/Reserva";
import Mesa from "../models/Mesa";

export class ReservaController {
  static async criar(req: Request, res: Response) {
    try {
      const {
        nomeCliente,
        contato,
        numeroMesa,
        quantidadePessoas,
        dataReserva,
        observacoes,
      } = req.body;

      /*
REGRA 1
Antecedência mínima
*/

      const horarioReserva = new Date(dataReserva);

      const agora = new Date();

      const umaHora = 60 * 60 * 1000;

      if (horarioReserva.getTime() < agora.getTime() + umaHora) {
        return res.status(400).json({
          erro: "Reserva precisa ter no mínimo 1 hora de antecedência",
        });
      }

      /*
REGRA 2
Mesa suporta pessoas
*/

      const mesa = await Mesa.findOne({
        numero: numeroMesa,
      });

      if (!mesa) {
        return res.status(404).json({
          erro: "Mesa não encontrada",
        });
      }

      if (quantidadePessoas > mesa.capacidade) {
        return res.status(400).json({
          erro: "A mesa não suporta essa quantidade",
        });
      }

      /*
REGRA 3
Não permitir conflito
*/

      const inicio = horarioReserva;

      const fim = new Date(inicio.getTime() + 90 * 60000);

      const conflito = await Reserva.findOne({
        numeroMesa,

        status: {
          $ne: "cancelado",
        },

        dataReserva: {
          $lt: fim,
        },
      });

      if (conflito) {
        return res.status(400).json({
          erro: "Mesa já reservada nesse horário",
        });
      }

      /*
REGRA 4
Status automático
*/

      let status = "reservado";

      const agoraStatus = new Date();

      if (agoraStatus >= inicio && agoraStatus <= fim) {
        status = "ocupado";
      }

      if (agoraStatus > fim) {
        status = "finalizado";
      }

      /*
Salvar
*/

      const reserva = await Reserva.create({
        nomeCliente,

        contato,

        numeroMesa,

        quantidadePessoas,

        dataReserva,

        observacoes,

        status,
      });

      console.log("Reserva criada");

      return res.status(201).json(reserva);
    } catch (error) {
      return res.status(500).json({
        erro: "Erro ao criar reserva",
      });
    }
  }

  /*
Cancelar
*/

  static async cancelar(req: Request, res: Response) {
    try {
      await Reserva.findByIdAndUpdate(
        req.params.id,

        {
          status: "cancelado",
        }
      );

      return res.json({
        mensagem: "Reserva cancelada",
      });
    } catch {
      return res.status(500).json({
        erro: "Erro",
      });
    }
  }
}