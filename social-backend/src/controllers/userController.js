const User = require('../models/User');

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-passwordHash').populate('followers following', 'username name');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.follow = async (req, res) => {
  try {
    const me = await User.findById(req.user.id);
    const other = await User.findById(req.params.id);
    if (!other) return res.status(404).json({ message: 'User not found' });

    // prevent double follow
    if (me.following.includes(other._id)) return res.status(400).json({ message: 'Already following' });

    me.following.push(other._id);
    other.followers.push(me._id);
    await me.save();
    await other.save();
    res.json({ message: 'Followed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.unfollow = async (req, res) => {
  try {
    const me = await User.findById(req.user.id);
    const other = await User.findById(req.params.id);
    if (!other) return res.status(404).json({ message: 'User not found' });

    me.following = me.following.filter(id => !id.equals(other._id));
    other.followers = other.followers.filter(id => !id.equals(me._id));
    await me.save();
    await other.save();
    res.json({ message: 'Unfollowed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
