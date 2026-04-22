const User = require('../models/User');

// ✅ GET CURRENT USER PROFILE
exports.getUser = async (req, res) => {
  try {
    const userId = req.user.id;

    console.log("GET USER ID:", userId); // debug

    const user = await User.findById(userId).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);

  } catch (error) {
    console.log("GET USER ERROR:", error.message);
    res.status(500).json({ error: error.message });
  }
};

// ✅ UPDATE USER PROFILE
exports.updateUser = async (req, res) => {
  try {
    const { name, email } = req.body;
    const userId = req.user.id;

    console.log("UPDATE USER ID:", userId);     // debug
    console.log("REQ BODY:", req.body);         // debug

    // Validation
    if (!name || !email) {
      return res.status(400).json({ message: 'Name and email are required' });
    }

    // ✅ Ensure update happens properly
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        $set: { name, email }   // 🔥 force update
      },
      {
        new: true,
        runValidators: true
      }
    ).select('-password');

    console.log("UPDATED USER:", updatedUser); // debug

    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(updatedUser);

  } catch (error) {
    console.log("UPDATE ERROR:", error.message);
    res.status(500).json({ error: error.message });
  }
};