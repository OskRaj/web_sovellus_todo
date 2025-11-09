import express from 'express'
import cors from 'cors'
import todoRouter from './routes/todoRouter.js'
import router from './routes/userRouter.js'
import userRouter from './routes/userRouter.js'

const port = process.env.PORT || 3001
const app = express()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: false }))
app.use('/', todoRouter)
app.use('/user', userRouter)
app.listen(port, () => {
    console.log(`Server listening on port ${port}`)
})

app.use((err, req, res, next) => {
    const statusCode = err.status || 500
    res.status(statusCode).json({
        error: {
            message: err.message,
            status: statusCode
        }
    })
})