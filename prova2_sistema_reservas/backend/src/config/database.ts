import mongoose from "mongoose"
import dotenv from "dotenv"

dotenv.config()

export async function connectDB() {
    try {

        await mongoose.connect(
            process.env.MONGO_URI!
        )

        console.log("Mongo conectado")

    } catch (erro) {

        console.log("Erro:", erro)

        process.exit(1)

    }
}