const protocolo = require("express")
const app = protocolo()
const exibir = require ("ejs")
const conetar = require("nodemon")

app.listen (3000, function(){
    console.log ("o servidor esta rodando na porta 3000")
})

app.get ("/ler",(request,response) =>{
    response.send ("ola mundo")
})