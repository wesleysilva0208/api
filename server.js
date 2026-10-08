const protocolo = require("express")
const app = protocolo()
const ejs = require ("ejs")
const conectar = require("nodemon")
const dotenv = require("dotenv")
dotenv.config()
const url = process.env.DATABASE_URL
const {MongoClient} = require("mongodb") 
app.set("view engine","ejs")

app.listen (3000, function(){
    console.log ("o servidor esta rodando na porta 3000")
})

app.get ("/ler",(request,response) =>{
    response.send ("ola mundo")
})