router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: 'Invalid credentials' });

  // Add password check here (hashed or plain depending on your setup)
  if (user.password !== password) return res.status(400).json({ message: 'Invalid credentials' });

  const token = jwt.sign(
    { _id: user._id, email: user.email, isAdmin: user.isAdmin },
    'your_jwt_secret',
    { expiresIn: '1h' }
  );
  res.json({ token, isAdmin: user.isAdmin });
});