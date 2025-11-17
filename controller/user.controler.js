import User from "../model/users.js"
import user from "../model/users.js"
import crypto from "crypto"

const registerUser = async (req,res) => {
     //res.send("registered hogaya")

    const{name, email, password} = req.body;

    if(!name || !email || !password){
        return res.status(400).json({
            message:"ALL fields are required to fill",
        });
    }
console.log(name);
console.log(email);
console.log(password);

try {
   const ex_user =await User.findOne({email})
   if(ex_user){
      return res.status(400).json({
        message: "user alredy exist"
      });
   }

   
 
   const cr_user= await User.create({
    name,
    email,
    password
   });
   console.log(cr_user )

   if(!cr_user){
      return res.status(400).json({
        message: "user alredy exist"
      });
   }

  const token = crypto.randomBytes(32).toString("hex")
  console.log(token)
  user.verificationToken =token;

  await user.bulkSave();

  // send email 
  const transporter = nodemailer.createTransport({
  host: process.env.MAILTRAP_HOST,
  port: process.env.MAILTRAP_PORT,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.MAILTRAP_USERNAME,
    pass: process.env.MAILTRAP_PASSWORD,
  },
});

const mailOption =  {
  from: process.env.MAILTRAP_SENDERMAIL,
    to: cr_user.email,
    subject: "Hello ✔",
    text: "verify your mail", // plain‑text body
    html: `pleae click on the following link 
    ${process.env.BASE_URL}/api/v1/users/verify${token}`, // HTML body
  };
   
   await transporter.sendMail(mailOption);

   res.status(200).json({
    message: "user register succes-fully",
    success: true,
   })

} catch (error) {
    res.status(400).json({
    message: "user not register",
    error,
    success: false,
   })
    
}


};

const verifyuser =  async(req,res) => {
  
}


export {registerUser};

