import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import db from "./utils/db.js";
import nodemailer from "nodemailer";

//import all routes
import userRouters from "./router/user.routers.js"

dotenv.config();

const app = express();

app.use(cors({
  origin:process.env.BASE_URL,   
  credentials: true,
  methods:["GET","POST","DELETE","OPTIONS"],
  allowedHeaders:['Content-Type','Authorization'], // case sensetive
 })
);

app.use(express.json()); // for useing json data
app.use(express.urlencoded({extended:true}));

const port = process.env.PORT || 4000;

app.get("/", (req, res) => {     // here app is web server
  res.send('Cohort on')
});

app.get("/Ani",(req,res) => {
 res.send("Ani running"); //controler
});

app.get("/SirJi",(req,res)=>{
  res.send("coding is on sir ji  with server")

});

//console.log(process.env)

//connect to db
db();

//user routes
app.use("/api/v1/users", userRouters);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
});
