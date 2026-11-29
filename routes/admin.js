const router = require("express").Router();
const User = require("../models/User");
const Item = require("../models/Item");
const Claim = require("../models/Claim");
const { protect, adminOnly } = require("../middleware/auth");

router.use(protect, adminOnly);
router.get("/stats", async (req, res, next) => {
  try {
    const [users, items, lost, found, claims, pendingClaims, recovered] = await Promise.all([
      User.countDocuments(), Item.countDocuments(), Item.countDocuments({ type: "Lost" }),
      Item.countDocuments({ type: "Found" }), Claim.countDocuments(),
      Claim.countDocuments({ status: "Pending" }), Item.countDocuments({ status: "Recovered" })
    ]);
    res.json({ users, items, lost, found, claims, pendingClaims, recovered });
  } catch (err) { next(err); }
});
router.get("/claims", async (req, res, next) => {
  try {
    const claims = await Claim.find().populate("item").populate("claimant", "name email").sort({ createdAt: -1 });
    res.json({ claims });
  } catch (err) { next(err); }
});
router.get("/items", async (req, res, next) => {
  try { res.json({ items: await Item.find().populate("user", "name email").sort({ createdAt: -1 }) }); }
  catch (err) { next(err); }
});
module.exports = router;
