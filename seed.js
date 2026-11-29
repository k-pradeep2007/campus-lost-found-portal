require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const Item = require("./models/Item");
const Claim = require("./models/Claim");

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  await Promise.all([Claim.deleteMany({}), Item.deleteMany({}), User.deleteMany({})]);
  const admin = await User.create({
    name: "Campus Administrator",
    email: process.env.ADMIN_EMAIL || "admin@campus.edu",
    password: await bcrypt.hash(process.env.ADMIN_PASSWORD || "ChangeMe123!", 12),
    role: "admin"
  });
  const students = await User.create([
    { name: "Aarav Kumar", email: "aarav@example.com", password: await bcrypt.hash("Student123!", 12) },
    { name: "Diya Sharma", email: "diya@example.com", password: await bcrypt.hash("Student123!", 12) }
  ]);
  const rows = [
    ["College ID Card","Documents","Blue university ID card in a transparent holder","Central Library","Lost"],
    ["Black Wallet","Personal Items","Small black wallet found near the food counter","Canteen","Found"],
    ["Blue Water Bottle","Accessories","Blue metal bottle with a sticker","Classroom 101","Lost"],
    ["Wireless Earbuds","Electronics","White earbuds in a charging case","Computer Lab 2","Found"],
    ["Mathematics Notebook","Stationery","Notebook with a blue cover","Central Library","Lost"],
    ["College Backpack","Bags","Navy backpack left beside the auditorium","Auditorium","Found"],
    ["Wrist Watch","Accessories","Silver watch with a black strap","Playground","Lost"],
    ["Scientific Calculator","Electronics","Black scientific calculator","Classroom 202","Found"],
    ["Keys","Personal Items","Three keys attached to a red keychain","Parking Area","Lost"],
    ["Umbrella","Accessories","Foldable dark umbrella","Main Block","Found"]
  ];
  await Item.insertMany(rows.map((r,i) => ({
    itemName:r[0], category:r[1], description:r[2], location:r[3],
    date:new Date(Date.now() - i*86400000), type:r[4],
    user: students[i % students.length]._id
  })));
  console.log("Seed complete. Admin:", admin.email, "| password:", process.env.ADMIN_PASSWORD || "ChangeMe123!");
  console.log("Student test accounts: aarav@example.com / Student123! and diya@example.com / Student123!");
  await mongoose.disconnect();
}
seed().catch(err => { console.error(err); process.exit(1); });
