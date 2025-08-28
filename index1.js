const express =  require('express');
const app = express();
const port = 5100
const nigerianPresident=[
    {name:'Buh]ari', term: 2020},
    {name:'Tinubu', term: 'till date'}
]


app.get ('/', (req,res) =>{
    console.log('slashed accessed');
response.send('Welcome Back')
})

app.get('/users',(req,res)=>{
    response.send(nigerianPresident)
})