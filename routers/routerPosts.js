//importo express
const express = require(`express`)
//assegno a router il risultato della funzione
const router = express.Router()
//definisco le rotte
//base
router.get(`/`, (req, res) => {
  // console.log()
})
//index
router.get(`/posts`, (req, res) => {
  res.send(`elenco dei post`)
})
//show
router.get(`/posts/:id`, (req, res)=> {
  const id = req.params.id
  res.send(`dettagli del post ${req.params.id}`)
})
//store
router.post(`/posts`, (req, res)=> {
  res.send(`crea una nuova pizza`)
})
//update
router.put(`/posts/:id`, (req, res)=> {
  const id = req.params.id
  res.send(`modifica integrale del post ${req.params.id}`)
})
//modify
router.patch(`/posts/:id`, (req, res)=> {
  const id = req.params.id
  res.send(`modifica parziale del post ${req.params.id}`)
})
//delete
router.delete(`/posts/:id`, (req, res) =>{
  const id = req.params.id
  res.send(`elimina il post ${req.params.id}`)
})

//esporto il router
module.exports = router