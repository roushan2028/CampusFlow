const Booking = require("../model/Booking");
const Resource = require("../model/Resource");
const Notification = require("../model/Notification");

const createBooking = async (req, res) => {
  try {
    const userId = req.user._id;

    const { resource, date, startTime, endTime, purpose } = req.body;

    const existingResource = await Resource.findById(resource);

    if (!existingResource) {
      return res.status(404).json({ message: "Resource not found" });
    }

    if (startTime >= endTime) {
      return res.status(400).json({
        message: "Invalid booking time",
      });
    }

    const bookingDate = new Date(date);
    const today = new Date();

    bookingDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    if (bookingDate < today) {
      return res.status(400).json({
        message: "Invalid booking date",
      });
    }

    const existingBooking = await Booking.findOne({
      resource: resource,
      date: bookingDate,
      startTime: { $lt: endTime },
      endTime: { $gt: startTime },
      status: { $in: ["pending", "approved"] },
    });

    if (existingBooking) {
      return res.status(409).json({
        message: "Resource is already booked for this time slot",
      });
    }

    const newBooking = new Booking({
      user: userId,
      resource,
      date: bookingDate,
      startTime,
      endTime,
      purpose,
    });

    await newBooking.save();

    return res
      .status(201)
      .json({ message: "new booking successfully created!!", newBooking });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

const getMyBookings = async (req, res) => {
  try {
    const userId = req.user._id;

    const bookings = await Booking.find({ user: userId })
      .populate("resource")
      .sort({ createdAt: -1 });

    if (bookings.length === 0) {
      return res.status(200).json({ message: "no bookings found" });
    }

    return res.status(200).json({ message: "Bookings", bookings });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
};

const getAllBookings = async (req, res) => {
  try {
    const filter = {};

    const status = req.query.status;

    if (status) {
      const allowedStatuses = ["pending", "approved", "rejected"];

      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
          message: "Invalid booking status",
        });
      }

      filter.status = status;
    }

    const allbookings = await Booking.find(filter)
      .populate("user", "name email role")
      .populate("resource", "name category location capacity")
      .sort({ createdAt: -1 });

    if (allbookings.length === 0) {
      return res.status(200).json({ message: "no booking found" });
    }

    return res
      .status(200)
      .json({ message: "all bookings are as follows", allbookings });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const updateBookingStatus = async (req, res) => {
  try {
    const bookingId = req.params.id;
    const { status } = req.body;

    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({
        message: "Status must be approved or rejected",
      });
    }

    const booking = await Booking.findById(bookingId);

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    booking.status = status;

    await booking.save();

    const notification = new Notification({
      user: booking.user,

      title:
        booking.status === "approved"
          ? "Booking Approved!"
          : "Booking Rejected!",

      message:
        booking.status === "approved"
          ? "Your booking request has been approved by the admin."
          : "Your booking request has been rejected by the admin.",

      type:
        booking.status === "approved" ? "booking_approved" : "booking_rejected",

      relatedBooking: booking._id,

      isRead: false,
    });

    await notification.save();

    const io = req.app.get("io");

    io.to(`user:${booking.user}`).emit(
      "new-notification",notification
    )

    return res.status(200).json({
      message: "Booking status updated successfully",
      booking,
    });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  getAllBookings,
  updateBookingStatus,
};
