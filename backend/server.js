import express from 'express';
import cors from 'cors';
import prismaPkg from '@prisma/client'
const { PrismaClient } = prismaPkg

const prisma = new PrismaClient()

const app = express();
app.use(express.json());
app.use(cors());

const port = 5001;


app.get('/register', async (req, res) => {
    res.send('funcionando')
    res.status(200)

})


app.post('/register', async (req, res) => {
    try {
        const novoUsuario = await prisma.user.create({
            data: {
                nome:      req.body.nome,
                email:     req.body.email,
                password:  req.body.password,
                birthdate: req.body.birthdate,
                posicao:   req.body.posicao,
                time:      req.body.time,
                whatsapp:  req.body.whatsapp,
            }
        });

        // Envia uma resposta de sucesso para o cliente
        res.status(201).json({ message: "Usuário criado com sucesso!", user: novoUsuario });

    } catch (error) {
        // Envia uma resposta de erro caso algo dê errado
        console.error("Erro ao criar usuário:", error);
        res.status(500).json({ message: "Ocorreu um erro no servidor." });
    }
});


app.delete('/register/:id', async(req,res) =>{
    await prisma.user.delete({
        where: {
            id: req.params.id
        }
    })
    res.status(200).json({ message: 'usuario deletado com sucesso!'})

})



app.listen(port, () => {
    console.log(`servidor rodando na porta http://localhost:${port}`)
})


/*
Acionando o banco de dados:
1.ligar o o server : utilizar o comando no backend >>> node server.js

2.ativar e entrar no banco de dados do mongo db : dentro da pasta prisma colocar comando >>> npx prisma studio 

3.colocar get/put ou delete no postman para mudar no banco de dados como:
    http://localhost:5001/register
    body:
        {
    "nome": "rafael",
    "email": "rafael.gmail.com",
    "password": "12385",
    "birthdate": "01/01/2000",
    "posicao": "goleiro",
    "time": "fcsp",
    "whatsapp": "11999999999"
    }
MUDAND0 APENAS O GET/PUT OU DELETE

*/
