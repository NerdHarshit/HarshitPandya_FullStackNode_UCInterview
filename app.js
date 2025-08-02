const express = require("express");
const app = express();
const showRoutes = require("./routes/showRoutes");

const PORT = 3000;

app.use(express.json());

app.use("/api",showRoutes);

app.get("/", (req , res)=>{
    res.send("Welcome to friends api");
});

app.listen(PORT,()=>{
    console.log("server running on http://localhost:${PORT}");
});