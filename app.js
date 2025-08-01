console.log(`hello world`)
//importo express
const express = require(`express`)
//assegno una variabile al risultato
const app = express()
//definisco la porta
const port = 3000
//inserisco il middleware per i file statici
app.use(express.static(`./imgs`))
//importo il file posts
const posts = require(`./routers/posts`)
