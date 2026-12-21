import mongoose from "mongoose"

export async function connectDB(): Promise<void>{
    try{
        const mongodb = process.env.MONGODB_URL

        if (!mongodb){
            throw new Error('Falta definir MONGODB_URL')
        }

        await mongoose.connect(mongodb)
        console.log('MONGODB conectado correctamente.')
    }
    catch(error){
        console.error('Error al conectar la DB:', error)
        process.exit(1)
    }
}