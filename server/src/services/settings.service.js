import { Settings } from '../models/Settings.model.js';

export const SettingsService = {
  async getPublic() {
    const settings = await Settings.find({ group: { $in: ['seo', 'contact', 'social', 'ui'] } }).lean();
    return settings.reduce((acc, s) => ({ ...acc, [s.key]: s.value }), {});
  },

  async getAll() {
    const settings = await Settings.find().lean();
    return settings.reduce((acc, s) => ({ ...acc, [s.key]: s.value }), {});
  },

  async upsert(key, value, group) {
    return Settings.findOneAndUpdate(
      { key },
      { key, value, group },
      { upsert: true, new: true, runValidators: true }
    );
  },
};
