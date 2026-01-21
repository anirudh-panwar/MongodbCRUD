const express = require('express');
const app = express();
const userModel = require("./usermodel");
app.get('/', (req, res) => {
res.send("hey");
})

app.get('/create', async (req, res) => {   // CREATE operation in MONGODB
let createduser = await userModel.create({
    name: "Anirudh",
    username: "Ani",
    email: "anirudhpanwar32@gmail.com"
})
res.send(createduser);

})

app.get('/read', async (req, res) => { // READ operation in MONGODB
    let users = await userModel.find();
    res.send(users);
})

app.get('/update', async (req, res) => {   // UPDATE operation in MONGODB
 let updateduser = await userModel.findOneAndUpdate({username: "Ani"}, {name: "Anirudh Panwar"}, {new: "true"})
  res.send(updateduser); 
})

app.get('/delete', async (req, res) => { // DELETE operation in MONGODB
    let deletedusers = await userModel.findOneAndDelete({username: "Ani"});
    res.send(deletedusers);
})



app.listen(3000);