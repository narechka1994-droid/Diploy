import express from 'express'
import cors from 'cors'
import YAML from 'yamljs'
import swagger from 'swagger-ui-express'
import { sequelize, User } from './src/index.js'

const app = express()
app.use(express.json())
app.use(express.urlencoded())
app.use(cors())

sequelize.sync().then(() => console.log("SYNC!"))

const docs = YAML.load("./routes.yaml")
app.use("/api", swagger.serve, swagger.setup(docs))




app.get("/users", async (req, res) => {
    const users = await User.findAll()
    res.send({ users:[] })
})

app.post("/users", async (req, res) => {
    const { name, surname } = req.body
    if (!name?.trim() || !surname?.trim()) {
        return res.status(400).send({ message: "please fill all the fields" })
    }
    const user = await User.create({ name, surname })
    res.status(201).send({ user })
})

app.get("/users/:id", async (req, res) => {
    const { id } = req.params
    const [result] = await User.findByPk(id)
    if (!result) {
        return res.status(404).send({ message: "Not Fuond" })
    }
    res.send({ user: result })
})



app.listen(3000, () => console.log("http://localhost:3000/api"))