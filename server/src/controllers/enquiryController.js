const { dbState } = require('../config/db');
const store = require('../store/inMemoryStore');
const Enquiry = require('../models/Enquiry');
const MenuItem = require('../models/MenuItem');
const GalleryItem = require('../models/GalleryItem');

const createEnquiry = async (req, res, next) => {
  try {
    const { customerName, phone, preferredContact, message, items } = req.body;

    if (!customerName || !phone) {
      return res.status(400).json({
        success: false,
        message: 'Customer Name and Phone number are required for order enquiry'
      });
    }

    const cleanItems = Array.isArray(items)
      ? items.map(it => ({
          itemId: it.itemId || it.id || '',
          name: it.name || 'Custom Item',
          quantity: Number(it.quantity) || 1,
          price: it.price || 'Price to be confirmed'
        }))
      : [];

    const enquiryData = {
      customerName: customerName.trim(),
      phone: phone.trim(),
      preferredContact: preferredContact || 'WhatsApp',
      message: message || '',
      items: cleanItems,
      status: 'New'
    };

    if (dbState.isDemoMode) {
      const newEnq = store.createEnquiry(enquiryData);
      return res.status(201).json({
        success: true,
        message: 'Your enquiry has been submitted. We will contact you via your preferred channel.',
        data: newEnq
      });
    }

    const newEnq = await Enquiry.create(enquiryData);
    res.status(201).json({
      success: true,
      message: 'Your enquiry has been submitted. We will contact you via your preferred channel.',
      data: newEnq
    });
  } catch (error) {
    next(error);
  }
};

const getEnquiries = async (req, res, next) => {
  try {
    const { status } = req.query;

    if (dbState.isDemoMode) {
      const list = store.getEnquiries(status);
      return res.json({ success: true, count: list.length, data: list });
    }

    const query = {};
    if (status && status !== 'All') {
      query.status = status;
    }

    const list = await Enquiry.find(query).sort({ createdAt: -1 });
    res.json({ success: true, count: list.length, data: list });
  } catch (error) {
    next(error);
  }
};

const getEnquiryById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (dbState.isDemoMode) {
      const enq = store.getEnquiryById(id);
      if (!enq) {
        return res.status(404).json({ success: false, message: 'Enquiry not found' });
      }
      return res.json({ success: true, data: enq });
    }

    const enq = await Enquiry.findById(id);
    if (!enq) {
      return res.status(404).json({ success: false, message: 'Enquiry not found' });
    }
    res.json({ success: true, data: enq });
  } catch (error) {
    next(error);
  }
};

const updateEnquiryStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['New', 'Contacted', 'Preparing', 'Completed', 'Closed'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Must be one of: ${validStatuses.join(', ')}`
      });
    }

    if (dbState.isDemoMode) {
      const updated = store.updateEnquiryStatus(id, status);
      if (!updated) {
        return res.status(404).json({ success: false, message: 'Enquiry not found' });
      }
      return res.json({
        success: true,
        message: `Enquiry status updated to ${status}`,
        data: updated
      });
    }

    const updated = await Enquiry.findByIdAndUpdate(id, { status }, { new: true });
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Enquiry not found' });
    }
    res.json({
      success: true,
      message: `Enquiry status updated to ${status}`,
      data: updated
    });
  } catch (error) {
    next(error);
  }
};

const deleteEnquiry = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (dbState.isDemoMode) {
      const deleted = store.deleteEnquiry(id);
      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Enquiry not found' });
      }
      return res.json({ success: true, message: 'Enquiry deleted successfully' });
    }

    const deleted = await Enquiry.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Enquiry not found' });
    }
    res.json({ success: true, message: 'Enquiry deleted successfully' });
  } catch (error) {
    next(error);
  }
};

const getDashboardStats = async (req, res, next) => {
  try {
    if (dbState.isDemoMode) {
      const stats = store.getStats();
      return res.json({ success: true, data: stats });
    }

    const [totalMenu, availableMenu, totalEnquiries, pendingEnquiries, galleryCount] = await Promise.all([
      MenuItem.countDocuments(),
      MenuItem.countDocuments({ isAvailable: true }),
      Enquiry.countDocuments(),
      Enquiry.countDocuments({ status: { $in: ['New', 'Contacted'] } }),
      GalleryItem.countDocuments()
    ]);

    res.json({
      success: true,
      data: {
        totalMenu,
        availableMenu,
        totalEnquiries,
        pendingEnquiries,
        galleryCount
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createEnquiry,
  getEnquiries,
  getEnquiryById,
  updateEnquiryStatus,
  deleteEnquiry,
  getDashboardStats
};
