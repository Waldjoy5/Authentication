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


};


export {registerUser};

