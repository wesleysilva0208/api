const protocolo = require("express")
const app = protocolo()
const ejs = require ("ejs")
const conectar = require("nodemon")
const dotenv = require("dotenv")
dotenv.config()
const url = process.env.DATABASE_URL
const ObjectId = require ("mongodb").ObjectId
const {MongoClient} = require("mongodb")
const client = new MongoClient(url)
let collection

const bodyparser = require('body-parser')

app.set("view engine","ejs") // define o modelo de visualização como EJS 

app.use(express.urlencode({extended: true}))

app.get('/', (req, res) => {
    res.render('index.ejs')
})
// Listar todos os registros (Ler/READ)
app.get("/show", async (req, res) =>{
    const crud = await collection.find().toArray()
    res.render("show.ejs", {crud})
})
// Criar um novo registro
app.post("/show", async(req, res) => {
    await collection.insertOne({
        name: req.body.name,
        username: req.body.surname
    })
    res.redirect("/show")
})
// Atualizar um registro
app.post("/edit/:id", async (req, res) => {
    await collection.updateOne(
    { _id: new ObjectId(req.params.id) },
    {
        $set: {
            name: req.body.name,
            surname: req.body.name
        }
    }
) 
res.redirect("/show")

})
// Visualizar por id
app.get("edit/:id", async (req, res) => {
    const crud = await collection.find({_id: new ObjectId(req.params.id)}).toArray()
    res.render("edit.ejs", {crud})
})

app.get("/delete/:id", async (req, res) =>{
    await collection.deleteOne({_id: newObjectId(req.params.id)})
    res.redirect("/show")
})

async function inciar(){
    await client.connect()
    const db = client.db('pessoa') // cria o banco de dados com o nome pessoa (create database pessoa)
    collection = db.collection('crud') // cria um collection com o nome crud (create table crud)
    console.log("Conectado com o MongoDB")
    app.listen (3000, function(){
    console.log ("o servidor esta rodando na porta 3000")
    })
}

iniciar().catch(function(error){
    console.error("Erro ao inciar a aplicação", erro)
})

app.get ("/ler",(request,response) =>{
    response.send ("hello word")
})

app.post('/show', (req, res) => {
    console.log(req.body)
})

