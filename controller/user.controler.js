const registerUser = async (req,res) => {
    res.send("registered")

    const{name, email, password} = req.body;

    if(!name||!email||!password){
        return res.status(400).json({
            message:"ALL fields are required to fill",
        });
    }
console.log(name);

};

export {registerUser};

// const login = async () => {
    
// }