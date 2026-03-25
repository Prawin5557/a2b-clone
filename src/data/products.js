// 1. Import all assets properly
import kajuKatliImg from "../assets/Kaju Katli.png";
import p2 from "../assets/Mysorepak.png";
import p3 from "../assets/Gulab Jamun.png";
import p4 from "../assets/Rasgulla.png";
import p5 from "../assets/Palkova.png";
import p6 from "../assets/Coconut Burfi.png";
import p7 from "../assets/Badam Halwa.png";
import p8 from "../assets/Rava Kesari.png";
import p9 from "../assets/Carrot Halwa.png";
import p10 from "../assets/Wheat Halwa.png";
import p11 from "../assets/Motichur Ladoo.png";
import p12 from "../assets/Besan Ladoo.png";
import p13 from "../assets/Dry Fruit Ladoo.png";
import p14 from "../assets/Murukku.png";
import p15 from "../assets/Mixture.png";
import p16 from "../assets/Ribbon Pakoda.png";
import p17 from "../assets/Omapodi.png";

// FIX: Added missing imports that were being used but not defined
// import p18 from "../assets/Thattai.png";
// import p19 from "../assets/Cashews.png";
// import p20 from "../assets/Almonds.png";
// import p21 from "../assets/Raisins.png";
// import p22 from "../assets/BadamMilk.png";
// import p23 from "../assets/RoseMilk.png";
// import p24 from "../assets/FilterCoffee.png";
// import p25 from "../assets/NanKhatai.png";
// import p26 from "../assets/SoanPapdi.png";

const products = [
  // SWEETS
  { id: 1, name: "Mysorepak", price: 480, category: "sweets", img: p2 },
  { id: 2, name: "Kaju Katli", price: 680, category: "sweets", img: kajuKatliImg },
  { id: 3, name: "Gulab Jamun", price: 220, category: "sweets", img: p3 },
  { id: 4, name: "Rasgulla", price: 240, category: "sweets", img: p4 },
  { id: 5, name: "Palkova", price: 320, category: "sweets", img: p5 },
  { id: 6, name: "Coconut Burfi", price: 280, category: "sweets", img: p6 },

  // HALWA
  { id: 7, name: "Badam Halwa", price: 760, category: "halwa", img: p7 },
  { id: 8, name: "Rava Kesari", price: 180, category: "halwa", img: p8 },
  { id: 9, name: "Carrot Halwa", price: 220, category: "halwa", img: p9 },
  { id: 10, name: "Wheat Halwa", price: 260, category: "halwa", img: p10 },

  // LADOO
  { id: 11, name: "Motichur Ladoo", price: 360, category: "ladoo", img: p11 },
  { id: 12, name: "Besan Ladoo", price: 280, category: "ladoo", img: p12 },
  { id: 13, name: "Dry Fruit Ladoo", price: 480, category: "ladoo", img: p13 },

  // SNACKS
  { id: 14, name: "Murukku", price: 140, category: "snacks", img: p14 },
  { id: 15, name: "Mixture", price: 120, category: "snacks", img: p15 },
  { id: 16, name: "Ribbon Pakoda", price: 130, category: "snacks", img: p16 },
  { id: 17, name: "Omapodi", price: 110, category: "snacks", img: p17 },
  { id: 18, name: "Thattai", price: 140, category: "snacks", img: p5 },

  // DRY FRUITS
  { id: 19, name: "Premium Cashews", price: 680, category: "dry-fruits", img: p5 },
  { id: 20, name: "Californian Almonds", price: 560, category: "dry-fruits", img: p5 },
  { id: 21, name: "Afghan Raisins", price: 280, category: "dry-fruits", img: p5 },

  // BEVERAGES
  { id: 22, name: "Badam Milk", price: 80, category: "beverages", img: p5 },
  { id: 23, name: "Rose Milk", price: 60, category: "beverages", img: p5 },
  { id: 24, name: "Filter Coffee", price: 50, category: "beverages", img: p5 },

  // BAKERY
  { id: 25, name: "Nan Khatai", price: 160, category: "bakery", img: p5 },
  { id: 26, name: "Soan Papdi", price: 200, category: "bakery", img: p5 },
];

export default products;