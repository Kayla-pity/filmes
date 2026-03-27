// controllers/musicaControllers.js
const filmesModels= require('../models/filmesModels'); 

// 1. READ (GET /clientes) - Buscar todos 
exports.getFilmes = async (req, res) => { 
  try { 
    const filmes = await filmesModels.findAll(); 
    res.json(filmes);  
  } catch (err) { 
    console.error('Erro ao buscar filme:', err); 
    res.status(500).json({ error: 'Erro interno ao buscar filme' }); 
  } 
}; 

// 2. CREATE (POST /clientes) - Criar novo 
exports.createFilmes = async (req, res) => { 
    
    const { titulo_original, titulo_portugues, ano_lancamento, data_lancamento, descricao, duracao, classificacao, pais_origin, idioma_origin} = req.body;  
     
    // Validação: Todos os campos são obrigatórios para o cadastro
    if (!titulo_original || !ano_lancamento || !data_lancamento || !descricao || !duracao || !classificacao || !pais_origin || !idioma_origin)  {
        return res.status(400).json({ error: 'Todos os campos são obrigatórios.' }); 
    } 

    try {
       const newFilmes
 = await filmesModels.create(titulo_original, titulo_portugues, ano_lancamento, data_lancamento, descricao, duracao, classificacao, pais_origin, idioma_origin);
        res.status(201).json(newFilmes);  
    } catch (err) { 
        console.error('Erro ao criar filme:', err); 
        res.status(500).json({ error: 'Erro interno ao criar filme' }); 
    } 
}; 

// 3. UPDATE (PUT /clientes/:id) - Atualizar existente 
exports.updateFilmes = async (req, res) => { 
    const id = req.params.id; // Captura ID da URL 
    const { titulo_original, titulo_portugues, ano_lancamento, data_lancamento, descricao, duracao, classificacao, pais_origin, idioma_origin } = req.body; // Captura os novos dados
     
    // Validação mínima
    if ( !titulo_original || !ano_lancamento || !data_lancamento || !descricao || !duracao || !classificacao || !pais_origin || !idioma_origin) { 
        return res.status(400).json({ error: 'Todos os campos são necessários para atualização.' }); 
    } 

    try { 
        // Passamos o ID e os novos campos para o Model
        const updatedFilmes= await filmesModels.update(titulo_original, titulo_portugues, ano_lancamento, data_lancamento, descricao, duracao, classificacao, pais_origin, idioma_origin); 
         
        if (!updatedFilmes) { 
            return res.status(404).json({ error: 'Produto não encontrado.' }); 
        } 

        res.json(updatedfilmes);  
    } catch (err) { 
        console.error('Erro ao atualizar filme:', err); 
        res.status(500).json({ error: 'Erro interno ao atualizar filme' }); 
    } 
}; 

// 4. DELETE (DELETE /clientes/:id) - Remover existente 
exports.deleteFilmes = async (req, res) => {
    const { id } = req.params;

    try {
        const deletefilmes = await filmesModels.delete(id);
        
        if (!deletefilmes) {
            return res.status(404).json({ error: 'Filme não encontrado para exclusão.' });
        }
        
        // Retornamos o produto deletado ou apenas uma mensagem de sucesso
        res.json({ message: 'Filme removido com sucesso', filmes: deletefilmes });
    } catch (err) {
        console.error('Erro ao deletar filme:', err);
        res.status(500).json({ error: 'Erro interno ao deletar filme' });
    }
};
