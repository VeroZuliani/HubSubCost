import express from "express";
import cors from "cors";
import "dotenv/config"
import { connectDB } from "./config/db";
import indexRoutes from './routes/index-routes'

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())
app.use(cors())

app.use('/app', indexRoutes)

async function server(): Promise<void>{
    try{
        await connectDB()

        app.listen(PORT, ()=>{
            console.log(`Servidor corriendo en http://localhost:${PORT}`)
        })
    }
    catch(error){
        console.error('Error al iniciar el servidor:', error)
        process.exit(1)
    }
}

server()
