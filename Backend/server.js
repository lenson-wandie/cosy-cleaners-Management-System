import express from 'express'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'
import {testConnection} from './src/Config/testConnection.js'
import { start } from 'repl'


const app = express()
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
dotenv.config({ path: path.join(__dirname, '.env') })
app.use(express.json())

app.get('/', (req, res) => {
  res.send('Hello World!')
})

const startServer = async () => {
try {
    await testConnection()
    app.listen(process.env.PORT, () => {
        console.log(`Server is running on port ${process.env.PORT}`)
  })    
} catch (error) {
    
}
}
startServer()

