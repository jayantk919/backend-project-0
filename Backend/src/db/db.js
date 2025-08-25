const mongoose = require('mongoose')

function connectDb (){
    mongoose.connect('mongodb+srv://Jayant:CRazb6fIO1XiEN4M@cluster0.xgzdge0.mongodb.net/cosmos').then(()=>{
        console.log('Connected to Database')        
    })
}

module.exports = connectDb