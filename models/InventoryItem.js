import mongoose from 'mongoose';

const inventorySchema = new mongoose.Schema({
    itemName: String,
    itemType: String,
    category: String,
    message: String,
    unit: Number,
    currentStock: Number,
    minStock: Number,
    isActive: Boolean
}, { 
    timestamps: true
});

const InventoryItem = mongoose.model('InventoryItem', inventorySchema);

export default InventoryItem;