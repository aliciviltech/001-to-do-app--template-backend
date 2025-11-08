import express from 'express'
import dotenv from 'dotenv'
import { authRouter } from './routes/authRoutes.js'
import { taskRouter } from './routes/taskRoutes.js'
import cors from 'cors'
dotenv.config()
const app = express()
app.use(express.json())
app.use(cors())
app.get('/', (req,res)=>{
    res.status(200).send('Welcome to backend 8800')
})

app.use('/auth', authRouter)
app.use('/tasks', taskRouter)

const PORT = process.env.PORT
app.listen(PORT, ()=>{
    console.log('Server started on:', PORT)
})