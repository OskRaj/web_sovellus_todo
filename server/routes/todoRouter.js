import { auth } from '../helpers/auth.js'
import { pool } from '../helpers/db.js'
import { Router } from 'express'
import { getTasks } from '../controllers/TaskController.js'
import { postTask } from '../controllers/TaskController.js'
import { deleteTaskController } from '../controllers/TaskController.js'
const router = Router()

router.get('/', auth, getTasks)
/*router.get('/', (req, res, next) => {
    pool.query('SELECT * FROM task', (err, result) => {
        if (err) {
            return next(err)
        }
        res.status(200).json(result.rows)
    })
})*/

router.post('/create', auth, postTask)
/*router.post('/create', auth, (req, res, next) => {
    const { task } = req.body
    if (!task) {
        return res.status(400).json({ error: 'Task is required' })
    }
    pool.query('insert into task (description) values ($1) returning *', [task.description],
        (err, result) => {
            if (err) {
                 return next(err)
            }
            res.status(201).json({ id: result.rows[0].id, description: task.description })
        })
})*/

router.delete('/delete/:id', auth, deleteTaskController)
/*router.delete('/delete/:id', auth, (req, res, next) => {
    const { id } = req.params
    console.log(`Deleting task with id: ${id}`)
    pool.query('delete from task WHERE id = $1',
        [id], (err, result) => {
            if (err) {
                console.error(err.message)
                return next (err)
            }
            if (result.rowCount === 0) {
                return res.status(404).json({ error: 'Task not found' })
            }
            return res.status(200).json({ id: id })
        })
})*/

export default router