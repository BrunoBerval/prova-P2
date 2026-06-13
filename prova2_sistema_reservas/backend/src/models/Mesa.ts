import mongoose from "mongoose"

const mesaSchema = new mongoose.Schema({

    numero: {
        type: Number,
        required: true,
        unique: true
    },

    capacidade: {
        type: Number,
        required: true
    },

    localizacao: {
        type: String,
        required: true
    }

})

export default mongoose.model(
    "Mesa",
    mesaSchema
)