const express = require('express')
const uploadFile = require('./services/storage.service')
const multer = require('multer')
const postModel = require('./model/post.model')
const cors = require('cors')

const upload = multer({storage:multer.memoryStorage()})

const app = express()
app.use(express.json())
app.use(cors())

app.post('/api/posts', upload.single('image'), async (req, res)=>{
    const {caption} = req.body
    const {buffer} = req.file
    const {url} = await uploadFile(buffer, 'photo')
    const post = await postModel.create({
        caption: caption,
        url: url
    })
    res.send(post)
})

app.get('/api/posts', async (req, res)=>{
    const post = await postModel.find()
    res.send(post)
})


module.exports = app