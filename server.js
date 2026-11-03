const protocolo = require("express")
const app = protocolo()
const ejs = require ("ejs")
const conectar = require("nodemon")
const dotenv = require("dotenv")
dotenv.config()
const url = process.env.DATABASE_URL
const ObjectId = require ('mongodb'). ObjectId
const {MongoClient} = require("mongodb")
const client = new MongoClient(url)
const db = client.db('pessoa')
const collection = db.collection('crud')
const bodyparser = require('body-parser')

app.set("view engine","ejs") // define o modelo de visualização como EJS 

app.get('/', (req, res) => {
    res.render('index.ejs')
})

app.listen (3000, function(){
    console.log ("o servidor esta rodando na porta 3000")
})

app.get ("/ler",(request,response) =>{
    response.send ("hello word")
})

app.post('/show', (req, res) => {
    console.log(req.body)
})

app.use(bodyParser.urlencode({extended: true}))

