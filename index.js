 const express = require('express');
const app = express();
require('ejs')
app.set('view engine', 'ejs')
const port = 5100;
const nigerianPresidents = [
    { name: 'Nnamdi azikwe', term: '1963-1966' },
    { name: 'major General Muritala Muhammed', term: '1975-1976' },
    { name: 'General Yakub Gowon', term: '1966-1975' },
    { name: 'Bola Ahmed Tinubu', term: '2021-till date' },
    { name: 'Shehu Shagari', term: '1979-1983' }
]

app.get('/', (request, response) => {
    console.log('slash accessed');
    response.send('Welcome Back Home')
})

app.get('/users', (req, res) => {
    res.send(nigerianPresidents)
})
app.get('/html', (req, res) => {
    res.sendFile(`${__dirname}/test.html`)
    // console.log(__dirname);
})

app.get('/ejs', (req, res) => {
    res.render('index', { name: "Oluwafemi" })
})

// app.get('/html',(req,res)=>{
//     res.sendFile(`${__dirname}/test.thml`)
// })

app.listen(port, () => {
    console.log(`server has started at ${port}`);
});



