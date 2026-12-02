import express from "express"


import connectDB from "./src/config/db.js"

import courseRoutes from "./src/routes/courceRoutes.js"
import userRoutes from "./src/routes/userRoutes.js"

const app = express()

connectDB()

app.use(express.json())


app.use("/api/cource" , courseRoutes)
app.use("/api/user" , userRoutes)

const PORT = 6000

app.listen(PORT , ()=>{
    console.log("Сервер успешно запушен на порту " + PORT);
    
})