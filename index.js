express=require('express')
app=express()
app.use(express.json())
app.post('/sum',(req,res)=>{

    const {a,b}=req.body
    if (typeof a!== 'number' || typeof b!== 'number'){
        return res.status(400).json({error:"Input must be Number"})
    }
    return res.json({sum:a+b})
})

const PORT=process.env.PORT||4001

app.listen(PORT,()=>{
    console.log(`Server Listening at ${PORT}`)
})

module.exports=app