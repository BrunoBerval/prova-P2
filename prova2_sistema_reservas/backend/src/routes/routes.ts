import { Router } from "express";
import { ReservaController } from "../controllers/reservaController";
import { MesaController } from "../controllers/mesaController";

const routes = Router();

// Rotas para Mesas
routes.post("/mesas", MesaController.criar);
routes.get("/mesas", MesaController.listar);
routes.get("/mesas/:id", MesaController.buscarPorId);
routes.get("/mesas/capacidade/:capacidade", MesaController.listarPorCapacidade);
routes.put("/mesas/:id", MesaController.atualizar);
routes.delete("/mesas/:id", MesaController.deletar);

// Rotas para Reservas
routes.post("/reservas", ReservaController.criar);
routes.patch("/reservas/:id/cancelar", ReservaController.cancelar);

export default routes;