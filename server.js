import express from 'express'
import QRCode from 'qrcode'
import { config } from 'dotenv'

const app = express()

app.use(express.urlencoded({extended:true}))

// .env setup
config({path:'.env'}) 

app.get('/',(req,res)=>{
    res.render('index.ejs',{qrcode_img:null})
})


app.post('/generate_qrcode', async(req,res)=>{
    const {text} = req.body

    try {
        
        const qrcode_img = await QRCode.toDataURL(text)
        
        res.render('index.ejs',{qrcode_img})
    } catch (error) {
        console.log("Error generating qr code...",error)
    }
})

const port = process.env.PORT

app.listen(port,()=>console.log(`server is running on port ${port}`))