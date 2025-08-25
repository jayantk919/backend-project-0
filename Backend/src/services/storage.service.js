var ImageKit = require("imagekit");

var imagekit = new ImageKit({
    publicKey : "public_acBtKDbzKEjD03Ar1CBKiMfCPPY=",
    privateKey : "private_EhK75yCJTXtap0+GAoyW59zbM/o=",
    urlEndpoint : "https://ik.imagekit.io/heroKodrLab"
});

function uploadFile(file, fileName){
    return imagekit.upload({
        file: file,
        fileName: fileName
    })
}


module.exports = uploadFile