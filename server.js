const express = require('express');
const exphbs = require('express-handlebras');
const app = express();
const port = 3000;

app.use(express.json(  ));
app.use(express.urlencoded({ extended: true }));

app.engine('handlebars', exphbs.engiine({ defaultLayout: false}));
app.set('view engine', 'handlebars');

let pessoas= [
    {id: 1, nome: 'pessoa 1'},
    {id: 2, nome: 'pessoa 2'},
    {id: 3, nome: 'pessoa  3'},
],


app.use(express.json());
app.use(express.undercoded({ extended: true}));

app.engine('handlebars', exphbs.engine({ defaultLayout: false }));
app.set('view engine', 'handlebars');


app.use(express.json());
app.use(express.undercoded({ extend: true }));

app.engine('handlebars', exphbs.engine({ default: false}));
app.set('view engine', 'handlebars');


app.listen(port, () => {
        console.log('Servidor em execução: http://localhost:${port}');
});


app.get('/', (req, res) => res.render('home'));

app.get('/pessoas/nova', (req, res) => res.render('cadastrarPessoa'));

app.post('/pessoas', (req, res) => {
    const { nome } = req.body;
    const novaPessoa = {id: pessoas.length + 1, nome};
    pessoas.push(novaPessoa);
    res.render('listarPessoas', { pessoas });
});


app.get('/pessoas/ver/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const pessoa = pessoas.find(p => p.id === id);
    if (!pessoa) return res.status(404).send('Pessoa não encontrada');

    res.render('detalharPessoa', { pessoa})

});


app.get('/pessoas/ver/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const pessoa = pessoas.find(p => p.id === id);
    if (!pessoa) return res.status(404).send('Pessoa não encontrada');

    res.render('editarPessoa' , {pessoa});

});

app.post('/pessoas/:id/editar', (req, res) => {
    const id = parseInt(req.params.id);
    const pessoa = pessoas.find(p => p.id === id);

    if (!pessoa) return res.status(404).send('Pessoa não encontrada');

    pessoa.nome = req.body.nome;
    res.render('listarPessoas' , { pessoas });

});


app.post('/pessoas/excuir/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = pessoas.findIndex(p => p.id === id);

    if (index === -1) return res.status(404).send('Pessoa não encontrada');

    pessoas.splice(index, 1);
    res.redirect('/pessoas');

});












