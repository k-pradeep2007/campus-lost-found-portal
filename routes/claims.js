const router = require("express").Router();
const Claim = require("../models/Claim");
const Item = require("../models/Item");
const { protect, adminOnly } = require("../middleware/auth");

router.post("/", protect, async (req, res, next) => {
  try {
    const { itemId, message } = req.body;
    if (!itemId || !message?.trim()) return res.status(400).json({ message: "Item and claim message are required" });
    const item = await Item.findById(itemId);
    if (!item) return res.status(404).json({ message: "Item not found" });
    if (String(item.user) === String(req.user._id)) return res.status(400).json({ message: "You cannot claim your own listing" });
    if (item.status !== "Open") return res.status(400).json({ message: "This item is no longer open for claims" });
    const claim = await Claim.create({ item: itemId, claimant: req.user._id, message: message.trim() });
    res.status(201).json({ message: "Claim submitted", claim });
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ message: "You have already claimed this item" });
    next(err);
  }
});
router.get("/my", protect, async (req, res, next) => {
  try {
    const claims = await Claim.find({ claimant: req.user._id }).populate("item").sort({ createdAt: -1 });
    res.json({ claims });
  } catch (err) { next(err); }
});
router.get("/received", protect, async (req, res, next) => {
  try {
    const myItems = await Item.find({ user: req.user._id }).select("_id");
    const claims = await Claim.find({ item: { $in: myItems.map(x => x._id) } }).populate("item").populate("claimant", "name email").sort({ createdAt: -1 });
    res.json({ claims });
  } catch (err) { next(err); }
});
router.put("/:id/status", protect, async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!["Approved", "Rejected"].includes(status)) return res.status(400).json({ message: "Status must be Approved or Rejected" });
    const claim = await Claim.findById(req.params.id).populate("item");
    if (!claim) return res.status(404).json({ message: "Claim not found" });
    const isOwner = String(claim.item.user) === String(req.user._id);
    if (!isOwner && req.user.role !== "admin") return res.status(403).json({ message: "Only the item owner or admin can review this claim" });
    if (claim.status !== "Pending") return res.status(400).json({ message: "This claim has already been reviewed" });
    claim.status = status;
    await claim.save();
    if (status === "Approved") {
      await Item.findByIdAndUpdate(claim.item._id, { status: "Claimed" });
      await Claim.updateMany({ item: claim.item._id, _id: { $ne: claim._id }, status: "Pending" }, { status: "Rejected" });
    }
    res.json({ message: `Claim ${status.toLowerCase()}`, claim });
  } catch (err) { next(err); }
});
router.put("/:id/recovered", protect, async (req, res, next) => {
  try {
    const claim = await Claim.findById(req.params.id).populate("item");
    if (!claim) return res.status(404).json({ message: "Claim not found" });
    const isOwner = String(claim.item.user) === String(req.user._id);
    if (!isOwner && req.user.role !== "admin") return res.status(403).json({ message: "Only owner or admin can confirm recovery" });
    if (claim.status !== "Approved") return res.status(400).json({ message: "Approve the claim before marking recovered" });
    await Item.findByIdAndUpdate(claim.item._id, { status: "Recovered" });
    res.json({ message: "Item marked as recovered" });
  } catch (err) { next(err); }
});
module.exports = router;
