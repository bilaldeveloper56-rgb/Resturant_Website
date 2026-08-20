const { dbState } = require('../config/db');
const store = require('../store/inMemoryStore');
const RestaurantSettings = require('../models/RestaurantSettings');
const { initialSettings } = require('../data/initialDemoData');

const getSettings = async (req, res, next) => {
  try {
    if (dbState.isDemoMode) {
      const settings = store.getSettings();
      return res.json({ success: true, data: settings });
    }

    let settings = await RestaurantSettings.findOne();
    if (!settings) {
      settings = await RestaurantSettings.create(initialSettings);
    }
    res.json({ success: true, data: settings });
  } catch (error) {
    next(error);
  }
};

const updateSettings = async (req, res, next) => {
  try {
    const updateData = req.body;

    if (dbState.isDemoMode) {
      const updated = store.updateSettings(updateData);
      return res.json({
        success: true,
        message: 'Restaurant settings updated successfully (Demo Mode)',
        data: updated
      });
    }

    let settings = await RestaurantSettings.findOne();
    if (!settings) {
      settings = await RestaurantSettings.create({ ...initialSettings, ...updateData });
    } else {
      Object.assign(settings, updateData);
      await settings.save();
    }

    res.json({
      success: true,
      message: 'Restaurant settings updated successfully',
      data: settings
    });
  } catch (error) {
    next(error);
  }
};

const resetDemoData = async (req, res, next) => {
  try {
    store.reset();
    res.json({
      success: true,
      message: 'Platform demo data successfully restored to fresh defaults.'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getSettings, updateSettings, resetDemoData };
