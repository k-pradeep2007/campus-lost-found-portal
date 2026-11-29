const router = require("express").Router();
const multer = require("multer");
const path = require("path");
const Item = require("../models/Item");
const Claim = require("../models/Claim");
const { protect } = require("../middleware/auth");

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, "../uploads")),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${Math.round(Math.random()*1e9)}${path.extname(file.originalname).toLowerCase()}`)
});
const upload = multer({ storage, limits: { fileSize: 3 * 1024 * 1024 }, fileFilter: (req, file, cb) => {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.mimetype)) return cb(new Error("Only JPG, PNG or WEBP images are allowed"));
  cb(null, true);
}});
router.get("/", async (req, res, next) => {
  try {
    const { q, category, location, type, sort } = req.query;
    const filter = {};
    if (q) filter.$or = [{ itemName: new RegExp(escapeRegex(q), "i") }, { description: new RegExp(escapeRegex(q), "i") }];
    if (category) filter.category = category;
    if (location) filter.location = new RegExp(escapeRegex(location), "i");
    if (type && ["Lost", "Found"].includes(type)) filter.type = type;
    const order = sort === "oldest" ? 1 : -1;
    const items = await Item.find(filter).populate("user", "name").sort({ createdAt: order });
    res.json({ items });
  } catch (err) { next(err); }
});
function escapeRegex(value) { return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
router.get("/mine", protect, async (req, res, next) => {
  try { res.json({ items: await Item.find({ user: req.user._id }).sort({ createdAt: -1 }) }); }
  catch (err) { next(err); }
});
router.get("/:id", async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id).populate("user", "name");
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json({ item });
  } catch (err) { next(err); }
});
router.post("/", protect, upload.single("image"), async (req, res, next) => {
  try {
    const { itemName, category, description, location, date, type } = req.body;
    if (!itemName || !category || !description || !location || !date || !["Lost", "Found"].includes(type))
      return res.status(400).json({ message: "All required item fields must be provided" });
    const item = await Item.create({ itemName, category, description, location, date, type, image: req.file ? `/uploads/${req.file.filename}` : "", user: req.user._id });
    res.status(201).json({ message: "Item reported successfully", item });
  } catch (err) { next(err); }
});
router.put("/:id", protect, async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });
    if (String(item.user) !== String(req.user._id) && req.user.role !== "admin") return res.status(403).json({ message: "You cannot edit this item" });
    const allowed = ["itemName", "category", "description", "location", "date", "type", "status"];
    allowed.forEach(key => { if (req.body[key] !== undefined) item[key] = req.body[key]; });
    await item.save();
    res.json({ message: "Item updated", item });
  } catch (err) { next(err); }
});
router.delete("/:id", protect, async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });
    if (String(item.user) !== String(req.user._id) && req.user.role !== "admin") return res.status(403).json({ message: "You cannot delete this item" });
    await Claim.deleteMany({ item: item._id });
    await item.deleteOne();
    res.json({ message: "Item deleted" });
  } catch (err) { next(err); }
});
module.exports = router;
