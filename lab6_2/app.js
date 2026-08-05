const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static('public'));

const fs = require('fs');
const path = require('path');

app.use((req,res,next)=>{
    // console.log(__dirname);
    const indexPath = path.join(__dirname, 'user.json');
    fs.access(indexPath,fs.constants.F_OK,(err)=>{
        if(err){
            fs.writeFile(indexPath, JSON.stringify([{"id":1,"name":"A"}]) ,(err)=>{
                if(err){
                    console.error('Error creating user.json:',err);
                }else{
                    console.error('user.json created successfully');
                }
            });
        }else{
            console.error('user.json exists');
            next();
        } 
    });
    
});

app.get('/', (req, res) => {
const json_user = JSON.parse(fs.readFileSync('user.json','utf8'));
res.json(json_user);
});

app.post('/users', (req, res) => {
    const newUser = req.body;
    const json_user = JSON.parse(fs.readFileSync('user.json','utf8'));
    json_user.push(newUser); 
    fs.writeFileSync('user.json', JSON.stringify(json_user));
    res.status(201).json(newUser);
})

app.put('/users/:id',(req,res)=>{
    const userId = parseInt(req.params.id);
    const json_user = JSON.parse(fs.readFileSync('user.json','utf8'));
    const userIndex = json_user.findIndex(user => user.id === userId);

    const updateUser = req.body;

    if(userIndex !== -1){
        const newData = [];
        for(let i = 0; i < json_user.length; i++){
            if(json_user[i].id === userId){
                newData.push(updateUser);
            }else{
                newData.push(json_user[i]);
            }
        }
        fs.writeFileSync('user.json', JSON.stringify(newData));
        res.json(updateUser); 
    }else{
        res.status(404).json({ message: 'User not found' });
    }
    
})

app.delete('/users/:id',(req,res) => {
    const userId = parseInt(req.params.id);
    const json_user = JSON.parse(fs.readFileSync('user.json','utf8'));
    const userIndex = json_user.findIndex(user => user.id === userId);

    const deleteUser = json_user[userIndex];

    if(userIndex !== -1){
        const newData = [];
        for(let i = 0; i < json_user.length; i++){
            if(json_user[i].id === userId){

            }else{
                newData.push(json_user[i]);
            }
        }
        fs.writeFileSync('user.json', JSON.stringify(newData));
        res.json(deleteUser); 
    }else{
        res.status(404).json({ message: 'User not found' });
    }
});
app.listen(3000, () => {
console.log('Server is running on port 3000');
});