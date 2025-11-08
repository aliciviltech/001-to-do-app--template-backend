import express from 'express'
import { register, viewUsers } from '../controller/authControllers.js'

export const authRouter = express.Router()

authRouter.get('/', (req,res)=>{
    res.status(200).send('Welcome To auth routes 8800/auth')
})

authRouter.get('/view-users',viewUsers)
authRouter.post('/register',register)