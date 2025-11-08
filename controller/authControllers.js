
const viewUsers = (req,res)=>{
    res.status(200).json({users:allUsers})
}

const register = (req, res) => {
    const body = req.body
    try {
        const user = allUsers.find((user) => user.email === body.email);
        if (user) {
            return res.status(400).send({ message: 'user already exists' })
        }
        allUsers.push(body);
        res.status(201).send({ message: 'user registered successfully' })
    } catch (error) {
        console.error("Error during registration:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}

export {viewUsers, register}