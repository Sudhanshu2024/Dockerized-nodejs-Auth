const user=require('../models/user');
const bcrypt=require('bcrypt');  
const jwt=require('jsonwebtoken');   

async function registerUser(req,res)  {
    try{
    const{username,password,role}=req.body;
    const existingUser=await user.findOne({username});
    if (existingUser) return res.status(400).json({ message: 'User already exists' });

    const newUser = new user({ username, password, role });
    await newUser.save();

    res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

  async function login(req, res) {
    try{
    const { username, password } = req.body;
    const User = await user.findOne({ username });
    if (!User) return res.status(401).json({ message: 'Invalid credentials' });
  
    const isPasswordValid = await bcrypt.compare(password, User.password);
    if (!isPasswordValid) return res.status(401).json({ message: 'Invalid credentials' });
  
    const token = jwt.sign({ userId: User._id,role:User.role }, process.env.SECRET, { expiresIn: '1h' });
    res.status(200).json({message: 'Login successful', token });
  }

  catch (err) {
    res.status(500).json({ error: err.message });
  }
}


module.exports = {
    registerUser,
    login
};