// routes/userRoutes.js 
const express = require('express'); 
const router = express.Router(); 
const filmesController = require('../components/filmesControllers'); 


// Lista todos os usuários
router.get('/', filmesController.getFilmes); 
 
// Cria um novo usuário (espera nome, cpf, email, telefone no body)
router.post('/', filmesController.createFilmes); 
 
// Atualiza um usuário pelo ID (espera nome, cpf, email, telefone no body)
router.put('/:id', filmesController.updateFilmes); 
 
// Remove um usuário pelo ID
router.delete('/:id', filmesController.deleteFilmes); 
 

module.exports = router;