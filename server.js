import express from 'express'
import {fileURLToPath} from 'url'
import path from 'node:path'
import names from './routes/namesRouter.js'
import logger from './middleware/logger.js'
import errorHandler from './middleware/error.js'
import notFound from './middleware/notFound.js'

const app = express()
const port = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

app.use(express.static(path.join(__dirname, 'public')))

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(logger)
app.use('/api/names', names)
app.use(notFound)
app.use(errorHandler)

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port} ✅🚀`['brightWhite']);
})
