const Notification = require("../model/Notification");
const user = require("../model/user");

const getAllNotification = async (req, res) => {
  try {
    const notification = await Notification.find({ user: req.user._id }).sort({
      createdAt: -1,
    });

    if (notification.length === 0) {
      return res.status(200).json({ message: "Notification not available" });
    }

    res
      .status(200)
      .json({ message: "Notification are as follows", notification });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
};

const markNotificationAsRead = async (req, res) => {
  try {
    const notId = req.params.id;

    const notification = await Notification.findOne({
      _id: notId,
      user: req.user._id,
    });

    if (!notification) {
      return res.status(404).json({ message: "Notification not available" });
    }

    notification.isRead = true;

    await notification.save();

    return res
      .status(200)
      .json({
        message: "Notification is mark as read successfully!!",
        notification,
      });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
};

const markAllRead = async (req, res) => {
  try {
    const notification = await Notification.updateMany(
      { user: req.user._id, isRead: false },
      { $set: { isRead: true } },
    );


    return res
      .status(200)
      .json({ message: "All message successfully mark as read", notification });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
};

const getUnreadNotificationCount = async(req,res) =>{
    try{
        // const notificationCount = await Notification.find({user:req.user._id,isRead:false});

        // return res.status(200).json({unreadNotification:notificationCount.length});

        const unreadCount = await Notification.countDocuments({
            user: req.user._id,
            isRead: false
        });

        return res.status(200).json({
            message: "Unread notification count fetched successfully",
            unreadCount
        });


    }catch(e){
        return res.status(500).json({ message: e.message });
    }
}

module.exports = { getAllNotification, markNotificationAsRead, markAllRead ,getUnreadNotificationCount };
