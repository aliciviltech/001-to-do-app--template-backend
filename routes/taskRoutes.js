import express from 'express'
import { addTask, deleteTask, updateTask, viewTask } from '../controller/taskController.js'

export const taskRouter = express.Router()

taskRouter.get('/view-task', viewTask)
taskRouter.post('/add-task', addTask)
taskRouter.delete('/delete-task/:id', deleteTask)
taskRouter.put('/update-task', updateTask)