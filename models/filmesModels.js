// models/userModel.js 
const pool = require('../db'); 

// 1. GET (Listar todos)
exports.findAll = async () => { 
    const text = 'SELECT id, titulo_original, titulo_portugues, ano_lancamento, data_lancamento, descricao, duracao, classificacao, pais_origin, idioma_origin FROM filmes ORDER BY id'; 
    const result = await pool.query(text); 
    return result.rows;  
};

// 2. POST (Criar novo)
exports.create = async (titulo_original, titulo_portugues, ano_lancamento, data_lancamento, descricao, duracao, classificacao, pais_origin, idioma_origin) => { 
    const text = `
        INSERT INTO filmes(titulo_original, titulo_portugues, ano_lancamento, data_lancamento, descricao, duracao, classificacao, pais_origin, idioma_origin) 
VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9) 
        RETURNING *`; 
    const values = [titulo_original, titulo_portugues, ano_lancamento, data_lancamento, descricao, duracao, classificacao, pais_origin, idioma_origin];  
    const result = await pool.query(text, values); 
    return result.rows[0]; 
};

// 3. PUT (Atualizar existente)
exports.update = async (id, titulo_original, titulo_portugues, ano_lancamento, data_lancamento, descricao, duracao, classificacao, pais_origin, idioma_origin  ) => {
    const text = `
        UPDATE filmes
        SET titulo_original = $1, titulo_portugues = $2, ano_lancamento = $3, data_lancamento = $4, descricao = $5, duracao = $6, classificacao = $7, pais_origin = $8, idioma_origin = $9
        WHERE id = $10
        RETURNING *`;
    const values = [titulo_original, titulo_portugues, ano_lancamento, data_lancamento, descricao, duracao, classificacao, pais_origin, idioma_origin  ];
    const result = await pool.query(text, values);
    return result.rows[0]; // Retorna o registro atualizado ou undefined se não achar o idprod
};

// 4. DELETE (Remover registro)
exports.delete = async (id) => {
    const text = 'DELETE FROM filmes WHERE id = $1 RETURNING *';
    const values = [id];
    const result = await pool.query(text, values);
    return result.rows[0]; // Retorna o registro que foi deletado para confirmação
};
