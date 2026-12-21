import {Router} from "express"

const router = Router()

router.get('/server', async(req,res) =>{
    try {
        res.status(200).json({status:'OK', message:'Servidor funcionando'})
        
    } catch (error) {
        res.status(500).json({status:'Internal Server Error', message:'Error en el servidor'})
    }
})


export default router