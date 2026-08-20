// In-Memory Database Store for Zero-Config Demo Mode
// Provides complete CRUD operations and state persistence during server runtime

const {
  initialSettings,
  initialCategories,
  initialMenuItems,
  initialGallery,
  initialEnquiries,
  initialAdmin
} = require('../data/initialDemoData');

class InMemoryStore {
  constructor() {
    this.reset();
  }

  reset() {
    this.settings = JSON.parse(JSON.stringify(initialSettings));
    this.categories = JSON.parse(JSON.stringify(initialCategories));
    this.menuItems = JSON.parse(JSON.stringify(initialMenuItems));
    this.gallery = JSON.parse(JSON.stringify(initialGallery));
    this.enquiries = JSON.parse(JSON.stringify(initialEnquiries));
    this.admin = JSON.parse(JSON.stringify(initialAdmin));
    console.log('[InMemoryStore] Initialized with clean demo data');
  }

  // --- Settings ---
  getSettings() {
    return { ...this.settings };
  }

  updateSettings(data) {
    this.settings = { ...this.settings, ...data, updatedAt: new Date().toISOString() };
    return { ...this.settings };
  }

  // --- Categories ---
  getCategories() {
    return [...this.categories].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
  }

  getCategoryById(id) {
    return this.categories.find(c => c.id === id || c._id === id);
  }

  createCategory(data) {
    const newCat = {
      id: `cat-${Date.now()}`,
      _id: `cat-${Date.now()}`,
      isActive: true,
      displayOrder: this.categories.length + 1,
      createdAt: new Date().toISOString(),
      ...data
    };
    this.categories.push(newCat);
    return newCat;
  }

  updateCategory(id, data) {
    const index = this.categories.findIndex(c => c.id === id || c._id === id);
    if (index === -1) return null;
    this.categories[index] = { ...this.categories[index], ...data, updatedAt: new Date().toISOString() };
    return this.categories[index];
  }

  deleteCategory(id) {
    const index = this.categories.findIndex(c => c.id === id || c._id === id);
    if (index === -1) return false;
    this.categories.splice(index, 1);
    return true;
  }

  // --- Menu Items ---
  getMenuItems(query = {}) {
    let items = [...this.menuItems];
    if (query.category) {
      items = items.filter(i => i.category.toLowerCase() === query.category.toLowerCase() || i.categoryId === query.category);
    }
    if (query.isFeatured !== undefined) {
      const isFeatured = query.isFeatured === 'true' || query.isFeatured === true;
      items = items.filter(i => i.isFeatured === isFeatured);
    }
    if (query.search) {
      const s = query.search.toLowerCase();
      items = items.filter(i => i.name.toLowerCase().includes(s) || i.description.toLowerCase().includes(s));
    }
    return items;
  }

  getMenuItemById(id) {
    return this.menuItems.find(i => i.id === id || i._id === id);
  }

  createMenuItem(data) {
    const newItem = {
      id: `item-${Date.now()}`,
      _id: `item-${Date.now()}`,
      isAvailable: true,
      isFeatured: false,
      priceLabel: "Demo Price / To be confirmed",
      createdAt: new Date().toISOString(),
      ...data
    };
    this.menuItems.push(newItem);
    return newItem;
  }

  updateMenuItem(id, data) {
    const index = this.menuItems.findIndex(i => i.id === id || i._id === id);
    if (index === -1) return null;
    this.menuItems[index] = { ...this.menuItems[index], ...data, updatedAt: new Date().toISOString() };
    return this.menuItems[index];
  }

  deleteMenuItem(id) {
    const index = this.menuItems.findIndex(i => i.id === id || i._id === id);
    if (index === -1) return false;
    this.menuItems.splice(index, 1);
    return true;
  }

  // --- Enquiries ---
  getEnquiries(status = null) {
    let list = [...this.enquiries];
    if (status && status !== 'All') {
      list = list.filter(e => e.status.toLowerCase() === status.toLowerCase());
    }
    return list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  getEnquiryById(id) {
    return this.enquiries.find(e => e.id === id || e._id === id);
  }

  createEnquiry(data) {
    const newEnq = {
      id: `enq-${Date.now()}`,
      _id: `enq-${Date.now()}`,
      status: "New",
      createdAt: new Date().toISOString(),
      ...data
    };
    this.enquiries.unshift(newEnq);
    return newEnq;
  }

  updateEnquiryStatus(id, status) {
    const index = this.enquiries.findIndex(e => e.id === id || e._id === id);
    if (index === -1) return null;
    this.enquiries[index].status = status;
    this.enquiries[index].updatedAt = new Date().toISOString();
    return this.enquiries[index];
  }

  deleteEnquiry(id) {
    const index = this.enquiries.findIndex(e => e.id === id || e._id === id);
    if (index === -1) return false;
    this.enquiries.splice(index, 1);
    return true;
  }

  // --- Gallery ---
  getGallery(category = null) {
    let list = [...this.gallery];
    if (category && category !== 'All') {
      list = list.filter(g => g.category.toLowerCase() === category.toLowerCase());
    }
    return list.sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
  }

  createGalleryItem(data) {
    const newItem = {
      id: `gal-${Date.now()}`,
      _id: `gal-${Date.now()}`,
      displayOrder: this.gallery.length + 1,
      createdAt: new Date().toISOString(),
      ...data
    };
    this.gallery.push(newItem);
    return newItem;
  }

  deleteGalleryItem(id) {
    const index = this.gallery.findIndex(g => g.id === id || g._id === id);
    if (index === -1) return false;
    this.gallery.splice(index, 1);
    return true;
  }

  // --- Admin Auth ---
  getAdminByEmail(email) {
    if (this.admin && this.admin.email.toLowerCase() === (email || '').toLowerCase()) {
      return this.admin;
    }
    return null;
  }

  // --- Statistics ---
  getStats() {
    const totalMenu = this.menuItems.length;
    const availableMenu = this.menuItems.filter(i => i.isAvailable !== false).length;
    const totalEnquiries = this.enquiries.length;
    const pendingEnquiries = this.enquiries.filter(e => e.status === 'New' || e.status === 'Contacted').length;
    const galleryCount = this.gallery.length;
    const categoriesCount = this.categories.length;

    return {
      totalMenu,
      availableMenu,
      totalEnquiries,
      pendingEnquiries,
      galleryCount,
      categoriesCount
    };
  }
}

const storeInstance = new InMemoryStore();
module.exports = storeInstance;
