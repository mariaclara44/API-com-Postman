// Importar pacotes/bibliotecas
import express from "express";
import dotenv from "dotenv";

//Importar lista de Array
import dados from "./src/data/dados.js";
const {bruxos, varinhas, pocoes, animais} = dados; 

// Criar aplicação com Express e configurar para aceitar JSON
const app = express();
app.use (express.json());

// Carregar variáveis de ambiente e definir constante para porta do servidor
dotenv.config();
const serverPort = process.env.PORT || 3001;

//Rota principal GET para "/"
app.get("/", (req, res) =>{
    res.send("🚀 Servidor funcionando...");
});

app.get ("/bruxos", (req, res) => {
    const {casa, ano, especialidade, nome } = req.query;
    let resultado = bruxos;

     if (casa) {
        resultado = resultado.filter((b) => b.casa.toLowerCase().includes(casa.toLowerCase()));
    }

    if (ano) {
        resultado = resultado.filter((b) => b.ano == ano);
    }

    if (especialidade) {
        resultado = resultado.filter((b) => b.especialidade.toLowerCase().includes(especialidade.toLowerCase()));
    }

    if (nome) {
        resultado = resultado.filter((b) => b.nome.toLowerCase().includes(nome.toLowerCase()));
    }

    res.status(200).json({
        total: resultado.length,
        data: resultado,
    });
});

//Adicionar o bruxo na minha lista
//é usar BODY para caprturar info
//mudar o  nodemon para node no package
//Verbo: POST 

app.post("/bruxos", (req, res) => {
    const {nome, casa, ano, varinha, mascote, patrono, especialidade, vivo } = req.body;

    //Quais itens obrigatorios?
    if (!nome || !casa) {
        return res.status(400).json ({
            success: false,
            message: "Nome e casa são obrigatorios para um bruxo" 
        });
    }
     //Criar o bruxo
    const novoBruxo ={
        id: bruxos.length + 1,
        nome, 
        casa, 
        ano: parseInt(ano),
        varinha,
        mascote,
        patrono,
        especialidade,
        vivo:  vivo
    }

    //Adicionar na lista 
    bruxos.push(novoBruxo);

    res.status(201).json({
        success: true,
        message: "Novo bruxo adicionado a Hogwarts!",
        data: novoBruxo,
    });
}); 

//Filtrar Varinhas
app.get("/varinhas", (req, res)=> {
    const {material, nucleo} = req.query;
    let filtraVarinhas = varinhas;

    if (material) {
        filtraVarinhas = filtraVarinhas.filter(b => b.material.toLowerCase().includes(material.toLowerCase()));
    }
    if (nucleo) {
        filtraVarinhas = filtraVarinhas.filter(b => b.nucleo.toLowerCase().includes(nucleo.toLowerCase()));
    }

    res.status(200).json ({
        total: filtraVarinhas.length,
        data: filtraVarinhas,
    });
}); 

//Adicionar varinha
app.post("/varinhas", (req, res) => {
    const { material, nucleo, comprimento} = req.body;

    //Itens obrigatórios 
    if (!material || !nucleo || !comprimento) {
        return res.status(400).json({
            success: false,
            message: "Material, nucleo e comprimento são obrigatórios para varinha!"
        });
    }
    //Criar nova varinha
    const varinhaNova = {
        id: varinhas.length +1,
        material,
        nucleo,
        comprimento
    }
    //Adicionar na lista 
    varinhas.push(varinhaNova);

        res.status(201).json ({
            success: true,
            message: "Uma varinha nova foi adicionada",
            data: varinhaNova,
        });
    
});

// Filtrar Poções
app.get("/pocoes", (req, res) => {
    const { nome, efeito } = req.query;
    let filtraPocoes = pocoes;
     if(nome) {
        filtraPocoes = filtraPocoes.filter((b) => b.nome.toLowerCase().includes(nome.toLowerCase()));
     }
     if (efeito) {
        filtraPocoes = filtraPocoes.filter((b) => b.efeito.toLowerCase().includes(efeito.toLowerCase()));
     }

     res.status(200).json ({
        total: filtraPocoes.length,
        data: filtraPocoes,
     });
});
// Filtrar Animais
app.get("/animais", (req, res) => {
    const { nome, tipo } = req.query;
    let filtraAnimais = animais;
     if(nome) {
        filtraAnimais = filtraAnimais.filter((b) => b.nome.toLowerCase().includes(nome.toLowerCase()));
     }
     if (tipo) {
        filtraAnimais = filtraAnimais.filter((b) => b.tipo.toLowerCase().includes(tipo.toLowerCase()));
     }

     res.status(200).json ({
        total: filtraAnimais.length,
        data: filtraAnimais,
     });
});

// Inciar servidor escutando na porta definida
app.listen(serverPort, () => {
    console.log(`Servirdor rodando em http://localhost:${serverPort}`); 
});