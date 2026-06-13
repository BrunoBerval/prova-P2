import mongoose from "mongoose"

const reservaSchema = new mongoose.Schema({

    nomeCliente: {
        type: String,
        required: true
    },

    contato: {
        type: String,
        required: true
    },

    numeroMesa: {
        type: Number,
        required: true
    },

    quantidadePessoas: {
        type: Number,
        required: true
    },

    dataReserva: {
        type: Date,
        required: true
    },

    observacoes: {
        type: String
    },

    status: {
        type: String,
        default: "reservado"
    }

})

export default mongoose.model(
    "Reserva",
    reservaSchema
)