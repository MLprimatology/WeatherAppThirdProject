var express = require('express');
var router = express.Router();
const fetch = require('node-fetch');
const User = require('../models/users');

const{checkBody} = require('../modules/checkBody')



router.post('/signup', (req, res) => {
    if(!checkBody({ ...req.body},['password','name','email'])){
        res.json({
            result:   false, 
            error: 'Missing or empty fields'
        })
    }else{
        User.findOne({ email: { $regex: new RegExp(req.body.email, 'i') } }).then((dbData=>{
            if (dbData === null){
                const newUser = new User({
                    name:req.body.name,
                    email: req.body.email,
                    password: req.body.password,
                });

                // Finally save in database
                newUser.save().then(()=> {
                    res.json({ 
                        result:true
                    })})
            }
            else{
                res.json({
                     result: false,
                     error: 'User already exists' 
                })
            }
        }))
    }
    

})

router.post('/signin', (req, res) => {
     if(!checkBody({ ...req.body},['password','email'])){
        res.json({
            result:   false, 
            error: 'Missing or empty fields'
        })    
    }else{
        User.findOne({ email: { $regex: new RegExp(req.body.email, 'i') },'password': req.body.password }).then(tempUser=>{
            if(tempUser === null){
                        res.json({
            result:   false, 
            error: 'User not found'
        })
            }else{
                res.json({result:true})
            }
        })
    }


})

module.exports = router;
