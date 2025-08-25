var ImageKit = require("imagekit");
require('dotenv').config()

var imagekit = new ImageKit({
    publicKey : process.env.publicKey,
    privateKey : process.env.privateKey,
    urlEndpoint : process.env.urlEndpoint
});

function uploadFile(file, fileName){
    return imagekit.upload({
        file: file,
        fileName: fileName
    })
}


module.exports = uploadFile