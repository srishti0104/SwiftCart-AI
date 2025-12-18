const products = [
  {
    "id": 1,
    "name": "Classic Security Camera Pro",
    "price": 361,
    "stock": 9,
    "tags": "safety, monitoring, home, surveillance",
    "image": "https://m.media-amazon.com/images/I/61b1WCL-7lL.jpg"
  },
  {
    "id": 2,
    "name": "Laptop Cooling Pad",
    "price": 291,
    "stock": 5,
    "tags": "gaming, work, temperature, performance",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPQt5wllwKd8sKwfuoFF4lhhpNVN4Re5i1fg&s"
  },
  {
    "id": 3,
    "name": "Smart Screen Protector",
    "price": 46,
    "stock": 12,
    "tags": "phone, protection, glass, screen",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHjB6HgN_PqmAqPztqefuUDDpt3Sj1WztGOw&s"
  },
  {
    "id": 4,
    "name": "Wireless Gaming Mouse",
    "price": 714,
    "stock": 3,
    "tags": "gaming, pc, precision, setup",
    "image": "https://www.amkette.com/cdn/shop/files/EvoFox_Banshee_2_Tri-Mode_Wireless_Gaming_Mouse_White.png?v=1757331463"
  },
  {
    "id": 5,
    "name": "Electric Kettle Red",
    "price": 419,
    "stock": 7,
    "tags": "tea, kitchen, fast, hot water",
    "image": "https://m.media-amazon.com/images/I/81jisGBkgcL._AC_UF894,1000_QL80_.jpg"
  },
  {
    "id": 6,
    "name": "LED Desk Lamp",
    "price": 436,
    "stock": 16,
    "tags": "study, light, room, work",
    "image": "https://m.media-amazon.com/images/I/51DcV4YJw2L._AC_UF1000,1000_QL80_.jpg"
  },
  {
    "id": 7,
    "name": "Exercise Ball",
    "price": 92,
    "stock": 7,
    "tags": "core, balance, home gym, workout",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2raB9wMYmZGLQrA-sSXG4_2Yywq0_YxPjDA&s"
  },
  {
    "id": 8,
    "name": "Compact Bath Towel Set",
    "price": 400,
    "stock": 4,
    "tags": "bathroom, soft, absorbent, luxury",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZfH-0SNb3-gYX3_Fxil_FnkADFCSKLbNokg&s"
  },
  {
    "id": 9,
    "name": "Planner Green",
    "price": 112,
    "stock": 6,
    "tags": "productivity, planning, goals, organization"
  },
  {
    "id": 10,
    "name": "Electric Kettle",
    "price": 577,
    "stock": 11,
    "tags": "tea, kitchen, fast, hot water"
  },
  {
    "id": 11,
    "name": "Foam Roller Pro",
    "price": 287,
    "stock": 14,
    "tags": "recovery, massage, flexibility, muscle"
  },
  {
    "id": 12,
    "name": "Electric Kettle",
    "price": 32,
    "stock": 8,
    "tags": "tea, kitchen, fast, hot water"
  },
  {
    "id": 13,
    "name": "HDMI Cable Blue 2.0",
    "price": 510,
    "stock": 20,
    "tags": "monitor, display, gaming, streaming"
  },
  {
    "id": 14,
    "name": "Classic Smart Light Bulb 3.0",
    "price": 441,
    "stock": 7,
    "tags": "home automation, lighting, energy, ambiance"
  },
  {
    "id": 15,
    "name": "Advanced Exercise Ball",
    "price": 401,
    "stock": 18,
    "tags": "core, balance, home gym, workout"
  },
  {
    "id": 16,
    "name": "Elite Weighted Blanket",
    "price": 80,
    "stock": 7,
    "tags": "sleep, anxiety, comfort, relaxation"
  },
  {
    "id": 17,
    "name": "Premium Screen Protector Plus",
    "price": 63,
    "stock": 14,
    "tags": "phone, protection, glass, screen"
  },
  {
    "id": 18,
    "name": "Monitor Arm Rose Gold",
    "price": 229,
    "stock": 0,
    "tags": "desk, ergonomic, adjustable, space saving"
  },
  {
    "id": 19,
    "name": "Premium Planner",
    "price": 125,
    "stock": 11,
    "tags": "productivity, planning, goals, organization"
  },
  {
    "id": 20,
    "name": "Compact Cable Management Box",
    "price": 291,
    "stock": 17,
    "tags": "organization, tidy, desk, wires"
  },
  {
    "id": 21,
    "name": "Monitor Arm",
    "price": 47,
    "stock": 4,
    "tags": "desk, ergonomic, adjustable, space saving"
  },
  {
    "id": 22,
    "name": "Desk Mat Plus",
    "price": 359,
    "stock": 0,
    "tags": "mouse, keyboard, desk, protection"
  },
  {
    "id": 23,
    "name": "Premium Blue Light Glasses Red",
    "price": 161,
    "stock": 0,
    "tags": "coding, eyes, screen, health"
  },
  {
    "id": 24,
    "name": "Wireless Charger Pad Red",
    "price": 679,
    "stock": 13,
    "tags": "phone, charging, convenient, desk"
  },
  {
    "id": 25,
    "name": "Mechanical Gaming Keyboard Red",
    "price": 206,
    "stock": 12,
    "tags": "gaming, typing, clicky, setup"
  },
  {
    "id": 26,
    "name": "Exercise Bike",
    "price": 47,
    "stock": 5,
    "tags": "cardio, home gym, cycling, fitness"
  },
  {
    "id": 27,
    "name": "Smart Throw Pillow Set",
    "price": 160,
    "stock": 14,
    "tags": "comfort, decor, couch, style"
  },
  {
    "id": 28,
    "name": "Electric Kettle Plus",
    "price": 99,
    "stock": 20,
    "tags": "tea, kitchen, fast, hot water"
  },
  {
    "id": 29,
    "name": "Elite Ergonomic Office Chair",
    "price": 264,
    "stock": 7,
    "tags": "work, back pain, desk, comfort"
  },
  {
    "id": 30,
    "name": "Yoga Block Set",
    "price": 365,
    "stock": 7,
    "tags": "flexibility, yoga, support, stretching"
  },
  {
    "id": 31,
    "name": "Security Camera",
    "price": 508,
    "stock": 10,
    "tags": "safety, monitoring, home, surveillance"
  },
  {
    "id": 32,
    "name": "Bed Sheet Set",
    "price": 272,
    "stock": 2,
    "tags": "bedroom, comfort, sleep, cotton"
  },
  {
    "id": 33,
    "name": "Cutting Board 2.0",
    "price": 508,
    "stock": 0,
    "tags": "kitchen, cooking, food prep, durable"
  },
  {
    "id": 34,
    "name": "Mechanical Gaming Keyboard 2.0",
    "price": 584,
    "stock": 16,
    "tags": "gaming, typing, clicky, setup"
  },
  {
    "id": 35,
    "name": "Exercise Ball",
    "price": 402,
    "stock": 7,
    "tags": "core, balance, home gym, workout"
  },
  {
    "id": 36,
    "name": "Phone Case Blue",
    "price": 329,
    "stock": 8,
    "tags": "protection, style, drop, phone"
  },
  {
    "id": 37,
    "name": "Premium Stainless Steel Water Bottle Rose Gold",
    "price": 24,
    "stock": 1,
    "tags": "hydration, eco-friendly, outdoor, sports"
  },
  {
    "id": 38,
    "name": "Ultra Dumbbells",
    "price": 129,
    "stock": 17,
    "tags": "strength, home gym, weights, muscle"
  },
  {
    "id": 39,
    "name": "Wireless Bluetooth Headphones Green",
    "price": 281,
    "stock": 4,
    "tags": "music, audio, wireless, travel"
  },
  {
    "id": 40,
    "name": "Essential Shower Curtain",
    "price": 567,
    "stock": 15,
    "tags": "bathroom, decor, waterproof, style"
  },
  {
    "id": 41,
    "name": "Pro Throw Pillow Set",
    "price": 59,
    "stock": 17,
    "tags": "comfort, decor, couch, style"
  },
  {
    "id": 42,
    "name": "Classic Whiteboard Blue",
    "price": 484,
    "stock": 5,
    "tags": "planning, brainstorming, office, notes"
  },
  {
    "id": 43,
    "name": "Laptop Stand",
    "price": 59,
    "stock": 4,
    "tags": "ergonomic, work, posture, desk"
  },
  {
    "id": 44,
    "name": "Kitchen Knife Set White",
    "price": 130,
    "stock": 14,
    "tags": "cooking, sharp, chef, utensils"
  },
  {
    "id": 45,
    "name": "Advanced Exercise Bike White",
    "price": 328,
    "stock": 4,
    "tags": "cardio, home gym, cycling, fitness"
  },
  {
    "id": 46,
    "name": "Premium Blender",
    "price": 402,
    "stock": 17,
    "tags": "smoothies, kitchen, healthy, breakfast"
  },
  {
    "id": 47,
    "name": "Ergonomic Mouse Pad",
    "price": 272,
    "stock": 3,
    "tags": "wrist support, comfort, desk, gaming"
  },
  {
    "id": 48,
    "name": "Thermal Insulated Flask",
    "price": 240,
    "stock": 13,
    "tags": "hiking, cold, winter, outdoor"
  },
  {
    "id": 49,
    "name": "Premium Planner Pro",
    "price": 64,
    "stock": 15,
    "tags": "productivity, planning, goals, organization"
  },
  {
    "id": 50,
    "name": "Security Camera",
    "price": 176,
    "stock": 11,
    "tags": "safety, monitoring, home, surveillance"
  },
  {
    "id": 51,
    "name": "Smart Monitor Arm Rose Gold",
    "price": 266,
    "stock": 2,
    "tags": "desk, ergonomic, adjustable, space saving"
  },
  {
    "id": 52,
    "name": "Treadmill Black",
    "price": 461,
    "stock": 12,
    "tags": "running, cardio, home gym, exercise"
  },
  {
    "id": 53,
    "name": "Screen Protector Rose Gold",
    "price": 423,
    "stock": 3,
    "tags": "phone, protection, glass, screen"
  },
  {
    "id": 54,
    "name": "HDMI Cable",
    "price": 697,
    "stock": 12,
    "tags": "monitor, display, gaming, streaming"
  },
  {
    "id": 55,
    "name": "Ab Roller Pro",
    "price": 264,
    "stock": 20,
    "tags": "core, abs, workout, strength"
  },
  {
    "id": 56,
    "name": "Planner",
    "price": 407,
    "stock": 10,
    "tags": "productivity, planning, goals, organization"
  },
  {
    "id": 57,
    "name": "Weighted Blanket",
    "price": 533,
    "stock": 6,
    "tags": "sleep, anxiety, comfort, relaxation"
  },
  {
    "id": 58,
    "name": "Sticky Notes Red",
    "price": 537,
    "stock": 20,
    "tags": "reminders, planning, organization, notes"
  },
  {
    "id": 59,
    "name": "Deluxe USB Microphone 2.0",
    "price": 47,
    "stock": 14,
    "tags": "streaming, podcast, audio, recording"
  },
  {
    "id": 60,
    "name": "Advanced Yoga Mat",
    "price": 207,
    "stock": 10,
    "tags": "exercise, home gym, fitness, stretching"
  },
  {
    "id": 61,
    "name": "Classic Wireless Charger Pad Blue",
    "price": 607,
    "stock": 13,
    "tags": "phone, charging, convenient, desk"
  },
  {
    "id": 62,
    "name": "Workout Gloves",
    "price": 499,
    "stock": 20,
    "tags": "grip, protection, lifting, gym"
  },
  {
    "id": 63,
    "name": "Elite Smart Watch",
    "price": 430,
    "stock": 15,
    "tags": "fitness, health, notifications, wearable"
  },
  {
    "id": 64,
    "name": "Classic Desk Organizer Silver",
    "price": 267,
    "stock": 0,
    "tags": "productivity, storage, tidy, workspace"
  },
  {
    "id": 65,
    "name": "Classic USB Microphone",
    "price": 223,
    "stock": 2,
    "tags": "streaming, podcast, audio, recording"
  },
  {
    "id": 66,
    "name": "Balance Board Silver",
    "price": 220,
    "stock": 1,
    "tags": "stability, core, workout, training"
  },
  {
    "id": 67,
    "name": "Deluxe Massage Gun",
    "price": 101,
    "stock": 15,
    "tags": "recovery, muscle, relaxation, soreness"
  },
  {
    "id": 68,
    "name": "Pro Security Camera",
    "price": 234,
    "stock": 5,
    "tags": "safety, monitoring, home, surveillance"
  },
  {
    "id": 69,
    "name": "Running Armband",
    "price": 420,
    "stock": 13,
    "tags": "phone, jogging, music, hands-free"
  },
  {
    "id": 70,
    "name": "Protein Shaker Bottle",
    "price": 139,
    "stock": 4,
    "tags": "nutrition, gym, protein, fitness"
  },
  {
    "id": 71,
    "name": "Resistance Bands",
    "price": 342,
    "stock": 13,
    "tags": "workout, strength, portable, exercise"
  },
  {
    "id": 72,
    "name": "Mechanical Gaming Keyboard Plus",
    "price": 528,
    "stock": 2,
    "tags": "gaming, typing, clicky, setup"
  },
  {
    "id": 73,
    "name": "Foam Roller",
    "price": 363,
    "stock": 13,
    "tags": "recovery, massage, flexibility, muscle"
  },
  {
    "id": 74,
    "name": "Water Bottle with Time Marker",
    "price": 266,
    "stock": 1,
    "tags": "hydration, fitness, tracking, health"
  },
  {
    "id": 75,
    "name": "Essential Humidifier",
    "price": 219,
    "stock": 3,
    "tags": "air, health, sleep, dry skin"
  },
  {
    "id": 76,
    "name": "Advanced Resistance Bands Red",
    "price": 87,
    "stock": 19,
    "tags": "workout, strength, portable, exercise"
  },
  {
    "id": 77,
    "name": "Treadmill",
    "price": 447,
    "stock": 6,
    "tags": "running, cardio, home gym, exercise"
  },
  {
    "id": 78,
    "name": "VR Headset",
    "price": 654,
    "stock": 0,
    "tags": "gaming, virtual reality, immersive, entertainment"
  },
  {
    "id": 79,
    "name": "Elite Wireless Charger Pad 3.0",
    "price": 593,
    "stock": 1,
    "tags": "phone, charging, convenient, desk"
  },
  {
    "id": 80,
    "name": "Screen Protector Gray",
    "price": 468,
    "stock": 4,
    "tags": "phone, protection, glass, screen"
  },
  {
    "id": 81,
    "name": "Advanced LED Monitor",
    "price": 400,
    "stock": 17,
    "tags": "gaming, work, display, screen"
  },
  {
    "id": 82,
    "name": "Classic Jump Rope Max",
    "price": 411,
    "stock": 13,
    "tags": "cardio, workout, portable, fat burning"
  },
  {
    "id": 83,
    "name": "Blue Light Glasses",
    "price": 43,
    "stock": 2,
    "tags": "coding, eyes, screen, health"
  },
  {
    "id": 84,
    "name": "Cable Management Box 2.0",
    "price": 344,
    "stock": 19,
    "tags": "organization, tidy, desk, wires"
  },
  {
    "id": 85,
    "name": "Compact Smart Thermostat",
    "price": 194,
    "stock": 7,
    "tags": "energy, temperature, home automation, savings"
  },
  {
    "id": 86,
    "name": "Wireless Earbuds Gray",
    "price": 599,
    "stock": 8,
    "tags": "music, running, commute, workout"
  },
  {
    "id": 87,
    "name": "Phone Stand",
    "price": 547,
    "stock": 1,
    "tags": "desk, phone, video, hands-free"
  },
  {
    "id": 88,
    "name": "Vacuum Cleaner",
    "price": 377,
    "stock": 3,
    "tags": "cleaning, home, floors, maintenance"
  },
  {
    "id": 89,
    "name": "Deluxe Workout Gloves",
    "price": 472,
    "stock": 7,
    "tags": "grip, protection, lifting, gym"
  },
  {
    "id": 90,
    "name": "Stapler Green",
    "price": 688,
    "stock": 10,
    "tags": "office supplies, documents, desk, organization"
  },
  {
    "id": 91,
    "name": "Compact Wireless Charger Pad Max",
    "price": 411,
    "stock": 5,
    "tags": "phone, charging, convenient, desk"
  },
  {
    "id": 92,
    "name": "Wireless Bluetooth Headphones",
    "price": 305,
    "stock": 13,
    "tags": "music, audio, wireless, travel"
  },
  {
    "id": 93,
    "name": "Desk Organizer",
    "price": 398,
    "stock": 2,
    "tags": "productivity, storage, tidy, workspace"
  },
  {
    "id": 94,
    "name": "Planner Max",
    "price": 479,
    "stock": 1,
    "tags": "productivity, planning, goals, organization"
  },
  {
    "id": 95,
    "name": "Premium Blender",
    "price": 144,
    "stock": 13,
    "tags": "smoothies, kitchen, healthy, breakfast"
  },
  {
    "id": 96,
    "name": "Compact Workout Gloves",
    "price": 491,
    "stock": 0,
    "tags": "grip, protection, lifting, gym"
  },
  {
    "id": 97,
    "name": "Premium Foam Roller",
    "price": 350,
    "stock": 1,
    "tags": "recovery, massage, flexibility, muscle"
  },
  {
    "id": 98,
    "name": "Phone Stand Gray",
    "price": 324,
    "stock": 16,
    "tags": "desk, phone, video, hands-free"
  },
  {
    "id": 99,
    "name": "Monitor Arm",
    "price": 276,
    "stock": 18,
    "tags": "desk, ergonomic, adjustable, space saving"
  },
  {
    "id": 100,
    "name": "Laptop Cooling Pad Red",
    "price": 334,
    "stock": 10,
    "tags": "gaming, work, temperature, performance"
  },
  {
    "id": 101,
    "name": "Advanced Noise Cancelling Earbuds",
    "price": 323,
    "stock": 3,
    "tags": "travel, music, focus, work"
  },
  {
    "id": 102,
    "name": "Standing Desk",
    "price": 375,
    "stock": 14,
    "tags": "health, work, adjustable, ergonomic"
  },
  {
    "id": 103,
    "name": "Coffee Maker",
    "price": 44,
    "stock": 10,
    "tags": "morning, kitchen, caffeine, brewing"
  },
  {
    "id": 104,
    "name": "Planner",
    "price": 393,
    "stock": 1,
    "tags": "productivity, planning, goals, organization"
  },
  {
    "id": 105,
    "name": "Wireless Earbuds",
    "price": 529,
    "stock": 5,
    "tags": "music, running, commute, workout"
  },
  {
    "id": 106,
    "name": "Pro Smart Light Bulb",
    "price": 536,
    "stock": 0,
    "tags": "home automation, lighting, energy, ambiance"
  },
  {
    "id": 107,
    "name": "Elite Workout Gloves",
    "price": 402,
    "stock": 18,
    "tags": "grip, protection, lifting, gym"
  },
  {
    "id": 108,
    "name": "Compact Thermal Insulated Flask Gray",
    "price": 356,
    "stock": 5,
    "tags": "hiking, cold, winter, outdoor"
  },
  {
    "id": 109,
    "name": "Security Camera Max",
    "price": 318,
    "stock": 3,
    "tags": "safety, monitoring, home, surveillance"
  },
  {
    "id": 110,
    "name": "Standing Desk",
    "price": 137,
    "stock": 4,
    "tags": "health, work, adjustable, ergonomic"
  },
  {
    "id": 111,
    "name": "Ultra Electric Kettle",
    "price": 60,
    "stock": 15,
    "tags": "tea, kitchen, fast, hot water"
  },
  {
    "id": 112,
    "name": "Yoga Mat",
    "price": 240,
    "stock": 14,
    "tags": "exercise, home gym, fitness, stretching"
  },
  {
    "id": 113,
    "name": "Laptop Cooling Pad",
    "price": 35,
    "stock": 11,
    "tags": "gaming, work, temperature, performance"
  },
  {
    "id": 114,
    "name": "Premium Treadmill Max",
    "price": 213,
    "stock": 7,
    "tags": "running, cardio, home gym, exercise"
  },
  {
    "id": 115,
    "name": "Ultra Ankle Weights 2.0",
    "price": 453,
    "stock": 0,
    "tags": "cardio, strength, workout, resistance"
  },
  {
    "id": 116,
    "name": "Plant for Desk Plus",
    "price": 386,
    "stock": 15,
    "tags": "decor, air quality, office, nature"
  },
  {
    "id": 117,
    "name": "Air Fryer",
    "price": 534,
    "stock": 17,
    "tags": "cooking, healthy, kitchen, crispy"
  },
  {
    "id": 118,
    "name": "Deluxe Pull Up Bar",
    "price": 494,
    "stock": 10,
    "tags": "strength, home gym, upper body, workout"
  },
  {
    "id": 119,
    "name": "Ab Roller Silver Plus",
    "price": 402,
    "stock": 9,
    "tags": "core, abs, workout, strength"
  },
  {
    "id": 120,
    "name": "Stainless Steel Water Bottle",
    "price": 108,
    "stock": 1,
    "tags": "hydration, eco-friendly, outdoor, sports"
  },
  {
    "id": 121,
    "name": "Air Fryer",
    "price": 522,
    "stock": 20,
    "tags": "cooking, healthy, kitchen, crispy"
  },
  {
    "id": 122,
    "name": "Essential Fitness Tracker Green",
    "price": 416,
    "stock": 1,
    "tags": "health, steps, exercise, monitoring"
  },
  {
    "id": 123,
    "name": "Electric Kettle",
    "price": 240,
    "stock": 18,
    "tags": "tea, kitchen, fast, hot water"
  },
  {
    "id": 124,
    "name": "Portable Power Bank",
    "price": 311,
    "stock": 20,
    "tags": "travel, phone, battery, tech"
  },
  {
    "id": 125,
    "name": "Water Bottle with Time Marker Rose Gold",
    "price": 444,
    "stock": 16,
    "tags": "hydration, fitness, tracking, health"
  },
  {
    "id": 126,
    "name": "Pro Massage Gun Gray",
    "price": 269,
    "stock": 8,
    "tags": "recovery, muscle, relaxation, soreness"
  },
  {
    "id": 127,
    "name": "Portable Power Bank",
    "price": 458,
    "stock": 12,
    "tags": "travel, phone, battery, tech"
  },
  {
    "id": 128,
    "name": "Ergonomic Office Chair",
    "price": 500,
    "stock": 12,
    "tags": "work, back pain, desk, comfort"
  },
  {
    "id": 129,
    "name": "Ultra Air Purifier Green Plus",
    "price": 375,
    "stock": 4,
    "tags": "allergies, clean air, health, home"
  },
  {
    "id": 130,
    "name": "Desk Mat",
    "price": 654,
    "stock": 15,
    "tags": "mouse, keyboard, desk, protection"
  },
  {
    "id": 131,
    "name": "Ultra Cable Management Box",
    "price": 128,
    "stock": 1,
    "tags": "organization, tidy, desk, wires"
  },
  {
    "id": 132,
    "name": "Premium Ab Roller Plus",
    "price": 33,
    "stock": 8,
    "tags": "core, abs, workout, strength"
  },
  {
    "id": 133,
    "name": "USB Microphone Blue Plus",
    "price": 335,
    "stock": 1,
    "tags": "streaming, podcast, audio, recording"
  },
  {
    "id": 134,
    "name": "Pen Holder Max",
    "price": 374,
    "stock": 12,
    "tags": "desk, organization, storage, supplies"
  },
  {
    "id": 135,
    "name": "Ultra Balance Board",
    "price": 360,
    "stock": 1,
    "tags": "stability, core, workout, training"
  },
  {
    "id": 136,
    "name": "Robot Vacuum",
    "price": 164,
    "stock": 16,
    "tags": "automated, cleaning, smart home, convenient"
  },
  {
    "id": 137,
    "name": "Compact Robot Vacuum",
    "price": 222,
    "stock": 11,
    "tags": "automated, cleaning, smart home, convenient"
  },
  {
    "id": 138,
    "name": "Blue Light Glasses",
    "price": 347,
    "stock": 3,
    "tags": "coding, eyes, screen, health"
  },
  {
    "id": 139,
    "name": "Deluxe Bath Towel Set",
    "price": 47,
    "stock": 15,
    "tags": "bathroom, soft, absorbent, luxury"
  },
  {
    "id": 140,
    "name": "Elite Filing Cabinet",
    "price": 485,
    "stock": 8,
    "tags": "storage, organization, office, documents"
  },
  {
    "id": 141,
    "name": "Phone Case",
    "price": 580,
    "stock": 17,
    "tags": "protection, style, drop, phone"
  },
  {
    "id": 142,
    "name": "Deluxe Mechanical Gaming Keyboard Max",
    "price": 599,
    "stock": 3,
    "tags": "gaming, typing, clicky, setup"
  },
  {
    "id": 143,
    "name": "Smart Wireless Gaming Mouse",
    "price": 607,
    "stock": 18,
    "tags": "gaming, pc, precision, setup"
  },
  {
    "id": 144,
    "name": "Smart Pull Up Bar Pro",
    "price": 176,
    "stock": 19,
    "tags": "strength, home gym, upper body, workout"
  },
  {
    "id": 145,
    "name": "Classic Smart Light Bulb Red",
    "price": 414,
    "stock": 0,
    "tags": "home automation, lighting, energy, ambiance"
  },
  {
    "id": 146,
    "name": "Elite Exercise Ball",
    "price": 440,
    "stock": 2,
    "tags": "core, balance, home gym, workout"
  },
  {
    "id": 147,
    "name": "USB Microphone",
    "price": 96,
    "stock": 18,
    "tags": "streaming, podcast, audio, recording"
  },
  {
    "id": 148,
    "name": "Foam Roller",
    "price": 137,
    "stock": 18,
    "tags": "recovery, massage, flexibility, muscle"
  },
  {
    "id": 149,
    "name": "Smart Sticky Notes",
    "price": 659,
    "stock": 9,
    "tags": "reminders, planning, organization, notes"
  },
  {
    "id": 150,
    "name": "Stainless Steel Water Bottle",
    "price": 145,
    "stock": 18,
    "tags": "hydration, eco-friendly, outdoor, sports"
  },
  {
    "id": 151,
    "name": "Thermal Insulated Flask",
    "price": 292,
    "stock": 18,
    "tags": "hiking, cold, winter, outdoor"
  },
  {
    "id": 152,
    "name": "Wireless Earbuds",
    "price": 702,
    "stock": 13,
    "tags": "music, running, commute, workout"
  },
  {
    "id": 153,
    "name": "Advanced Gym Bag Red",
    "price": 376,
    "stock": 9,
    "tags": "storage, travel, workout, organization"
  },
  {
    "id": 154,
    "name": "Elite USB-C Fast Charger",
    "price": 668,
    "stock": 18,
    "tags": "phone, charging, tech, portable"
  },
  {
    "id": 155,
    "name": "Yoga Mat Plus",
    "price": 382,
    "stock": 1,
    "tags": "exercise, home gym, fitness, stretching"
  },
  {
    "id": 156,
    "name": "Running Armband Black",
    "price": 362,
    "stock": 14,
    "tags": "phone, jogging, music, hands-free"
  },
  {
    "id": 157,
    "name": "Foam Roller",
    "price": 436,
    "stock": 5,
    "tags": "recovery, massage, flexibility, muscle"
  },
  {
    "id": 158,
    "name": "Foam Roller",
    "price": 190,
    "stock": 18,
    "tags": "recovery, massage, flexibility, muscle"
  },
  {
    "id": 159,
    "name": "Gym Bag Plus",
    "price": 322,
    "stock": 17,
    "tags": "storage, travel, workout, organization"
  },
  {
    "id": 160,
    "name": "Adjustable Kettlebell",
    "price": 172,
    "stock": 9,
    "tags": "strength, workout, versatile, training"
  },
  {
    "id": 161,
    "name": "Ultra Vacuum Cleaner",
    "price": 359,
    "stock": 7,
    "tags": "cleaning, home, floors, maintenance"
  },
  {
    "id": 162,
    "name": "Vacuum Cleaner",
    "price": 568,
    "stock": 2,
    "tags": "cleaning, home, floors, maintenance"
  },
  {
    "id": 163,
    "name": "Laptop Cooling Pad Silver",
    "price": 461,
    "stock": 14,
    "tags": "gaming, work, temperature, performance"
  },
  {
    "id": 164,
    "name": "Ultra Screen Protector",
    "price": 555,
    "stock": 14,
    "tags": "phone, protection, glass, screen"
  },
  {
    "id": 165,
    "name": "Wireless Keyboard Mouse Combo",
    "price": 560,
    "stock": 13,
    "tags": "work, desk, wireless, ergonomic"
  },
  {
    "id": 166,
    "name": "Advanced Yoga Mat",
    "price": 100,
    "stock": 17,
    "tags": "exercise, home gym, fitness, stretching"
  },
  {
    "id": 167,
    "name": "Wireless Gaming Mouse",
    "price": 508,
    "stock": 8,
    "tags": "gaming, pc, precision, setup"
  },
  {
    "id": 168,
    "name": "Bed Sheet Set",
    "price": 194,
    "stock": 20,
    "tags": "bedroom, comfort, sleep, cotton"
  },
  {
    "id": 169,
    "name": "Thermal Insulated Flask Rose Gold 3.0",
    "price": 454,
    "stock": 8,
    "tags": "hiking, cold, winter, outdoor"
  },
  {
    "id": 170,
    "name": "Smart Watch Red",
    "price": 123,
    "stock": 3,
    "tags": "fitness, health, notifications, wearable"
  },
  {
    "id": 171,
    "name": "Throw Pillow Set White",
    "price": 403,
    "stock": 9,
    "tags": "comfort, decor, couch, style"
  },
  {
    "id": 172,
    "name": "Paper Shredder",
    "price": 233,
    "stock": 1,
    "tags": "security, privacy, documents, office"
  },
  {
    "id": 173,
    "name": "Smart Shower Curtain Green",
    "price": 598,
    "stock": 0,
    "tags": "bathroom, decor, waterproof, style"
  },
  {
    "id": 174,
    "name": "Smart Light Bulb Pro",
    "price": 84,
    "stock": 18,
    "tags": "home automation, lighting, energy, ambiance"
  },
  {
    "id": 175,
    "name": "Smart Sticky Notes",
    "price": 305,
    "stock": 7,
    "tags": "reminders, planning, organization, notes"
  },
  {
    "id": 176,
    "name": "Ergonomic Mouse Pad Rose Gold",
    "price": 676,
    "stock": 16,
    "tags": "wrist support, comfort, desk, gaming"
  },
  {
    "id": 177,
    "name": "Plant for Desk Max",
    "price": 593,
    "stock": 13,
    "tags": "decor, air quality, office, nature"
  },
  {
    "id": 178,
    "name": "Wireless Charger Pad",
    "price": 244,
    "stock": 2,
    "tags": "phone, charging, convenient, desk"
  },
  {
    "id": 179,
    "name": "Protein Shaker Bottle Plus",
    "price": 176,
    "stock": 5,
    "tags": "nutrition, gym, protein, fitness"
  },
  {
    "id": 180,
    "name": "Premium Stapler",
    "price": 645,
    "stock": 15,
    "tags": "office supplies, documents, desk, organization"
  },
  {
    "id": 181,
    "name": "HDMI Cable",
    "price": 222,
    "stock": 10,
    "tags": "monitor, display, gaming, streaming"
  },
  {
    "id": 182,
    "name": "Deluxe Ab Roller",
    "price": 50,
    "stock": 14,
    "tags": "core, abs, workout, strength"
  },
  {
    "id": 183,
    "name": "Plant for Desk",
    "price": 31,
    "stock": 0,
    "tags": "decor, air quality, office, nature"
  },
  {
    "id": 184,
    "name": "Running Armband",
    "price": 114,
    "stock": 6,
    "tags": "phone, jogging, music, hands-free"
  },
  {
    "id": 185,
    "name": "Yoga Mat",
    "price": 84,
    "stock": 7,
    "tags": "exercise, home gym, fitness, stretching"
  },
  {
    "id": 186,
    "name": "Vacuum Cleaner",
    "price": 513,
    "stock": 17,
    "tags": "cleaning, home, floors, maintenance"
  },
  {
    "id": 187,
    "name": "USB-C Fast Charger",
    "price": 783,
    "stock": 14,
    "tags": "phone, charging, tech, portable"
  },
  {
    "id": 188,
    "name": "Screen Protector 3.0",
    "price": 722,
    "stock": 20,
    "tags": "phone, protection, glass, screen"
  },
  {
    "id": 189,
    "name": "Deluxe Water Bottle with Time Marker Blue",
    "price": 49,
    "stock": 10,
    "tags": "hydration, fitness, tracking, health"
  },
  {
    "id": 190,
    "name": "Balance Board",
    "price": 340,
    "stock": 19,
    "tags": "stability, core, workout, training"
  },
  {
    "id": 191,
    "name": "Treadmill",
    "price": 265,
    "stock": 2,
    "tags": "running, cardio, home gym, exercise"
  },
  {
    "id": 192,
    "name": "Premium Mechanical Gaming Keyboard",
    "price": 385,
    "stock": 8,
    "tags": "gaming, typing, clicky, setup"
  },
  {
    "id": 193,
    "name": "Gym Bag",
    "price": 215,
    "stock": 12,
    "tags": "storage, travel, workout, organization"
  },
  {
    "id": 194,
    "name": "Mechanical Gaming Keyboard",
    "price": 197,
    "stock": 6,
    "tags": "gaming, typing, clicky, setup"
  },
  {
    "id": 195,
    "name": "Premium Whiteboard Gray",
    "price": 269,
    "stock": 5,
    "tags": "planning, brainstorming, office, notes"
  },
  {
    "id": 196,
    "name": "Bed Sheet Set",
    "price": 103,
    "stock": 15,
    "tags": "bedroom, comfort, sleep, cotton"
  },
  {
    "id": 197,
    "name": "Elite Shower Curtain",
    "price": 251,
    "stock": 0,
    "tags": "bathroom, decor, waterproof, style"
  },
  {
    "id": 198,
    "name": "Treadmill",
    "price": 389,
    "stock": 20,
    "tags": "running, cardio, home gym, exercise"
  },
  {
    "id": 199,
    "name": "Laptop Stand",
    "price": 552,
    "stock": 9,
    "tags": "ergonomic, work, posture, desk"
  },
  {
    "id": 200,
    "name": "Ultra LED Desk Lamp",
    "price": 608,
    "stock": 9,
    "tags": "study, light, room, work"
  },
  {
    "id": 201,
    "name": "Essential Robot Vacuum Gray Pro",
    "price": 56,
    "stock": 0,
    "tags": "automated, cleaning, smart home, convenient"
  },
  {
    "id": 202,
    "name": "Ab Roller Silver",
    "price": 338,
    "stock": 2,
    "tags": "core, abs, workout, strength"
  },
  {
    "id": 203,
    "name": "Pull Up Bar",
    "price": 164,
    "stock": 0,
    "tags": "strength, home gym, upper body, workout"
  },
  {
    "id": 204,
    "name": "Wireless Charger Pad",
    "price": 478,
    "stock": 12,
    "tags": "phone, charging, convenient, desk"
  },
  {
    "id": 205,
    "name": "Ultra Pen Holder",
    "price": 467,
    "stock": 7,
    "tags": "desk, organization, storage, supplies"
  },
  {
    "id": 206,
    "name": "Smart Humidifier",
    "price": 46,
    "stock": 5,
    "tags": "air, health, sleep, dry skin"
  },
  {
    "id": 207,
    "name": "Phone Stand",
    "price": 518,
    "stock": 20,
    "tags": "desk, phone, video, hands-free"
  },
  {
    "id": 208,
    "name": "Smart Watch Silver",
    "price": 615,
    "stock": 9,
    "tags": "fitness, health, notifications, wearable"
  },
  {
    "id": 209,
    "name": "Pro Humidifier",
    "price": 63,
    "stock": 17,
    "tags": "air, health, sleep, dry skin"
  },
  {
    "id": 210,
    "name": "Compact Smart Thermostat",
    "price": 538,
    "stock": 3,
    "tags": "energy, temperature, home automation, savings"
  },
  {
    "id": 211,
    "name": "Bluetooth Speaker",
    "price": 212,
    "stock": 19,
    "tags": "music, outdoor, party, portable"
  },
  {
    "id": 212,
    "name": "Deluxe 4K Webcam 3.0",
    "price": 516,
    "stock": 0,
    "tags": "streaming, video, work, meetings"
  },
  {
    "id": 213,
    "name": "Exercise Ball",
    "price": 255,
    "stock": 3,
    "tags": "core, balance, home gym, workout"
  },
  {
    "id": 214,
    "name": "Premium Stapler",
    "price": 684,
    "stock": 3,
    "tags": "office supplies, documents, desk, organization"
  },
  {
    "id": 215,
    "name": "Laptop Cooling Pad",
    "price": 246,
    "stock": 2,
    "tags": "gaming, work, temperature, performance"
  },
  {
    "id": 216,
    "name": "Laptop Cooling Pad",
    "price": 223,
    "stock": 14,
    "tags": "gaming, work, temperature, performance"
  },
  {
    "id": 217,
    "name": "Ultra Wireless Charger Pad 2.0",
    "price": 87,
    "stock": 13,
    "tags": "phone, charging, convenient, desk"
  },
  {
    "id": 218,
    "name": "Stainless Steel Water Bottle 3.0",
    "price": 541,
    "stock": 16,
    "tags": "hydration, eco-friendly, outdoor, sports"
  },
  {
    "id": 219,
    "name": "Deluxe Sticky Notes 2.0",
    "price": 440,
    "stock": 10,
    "tags": "reminders, planning, organization, notes"
  },
  {
    "id": 220,
    "name": "Whiteboard Gray Max",
    "price": 616,
    "stock": 15,
    "tags": "planning, brainstorming, office, notes"
  },
  {
    "id": 221,
    "name": "Ultra Air Purifier",
    "price": 286,
    "stock": 3,
    "tags": "allergies, clean air, health, home"
  },
  {
    "id": 222,
    "name": "Throw Pillow Set Blue",
    "price": 370,
    "stock": 16,
    "tags": "comfort, decor, couch, style"
  },
  {
    "id": 223,
    "name": "Bluetooth Speaker",
    "price": 39,
    "stock": 17,
    "tags": "music, outdoor, party, portable"
  },
  {
    "id": 224,
    "name": "Ultra Desk Organizer Black Plus",
    "price": 41,
    "stock": 13,
    "tags": "productivity, storage, tidy, workspace"
  },
  {
    "id": 225,
    "name": "Essential Vacuum Cleaner Red",
    "price": 31,
    "stock": 16,
    "tags": "cleaning, home, floors, maintenance"
  },
  {
    "id": 226,
    "name": "Compact Weighted Blanket",
    "price": 423,
    "stock": 14,
    "tags": "sleep, anxiety, comfort, relaxation"
  },
  {
    "id": 227,
    "name": "Pull Up Bar",
    "price": 446,
    "stock": 20,
    "tags": "strength, home gym, upper body, workout"
  },
  {
    "id": 228,
    "name": "LED Monitor",
    "price": 396,
    "stock": 20,
    "tags": "gaming, work, display, screen"
  },
  {
    "id": 229,
    "name": "LED Desk Lamp",
    "price": 376,
    "stock": 19,
    "tags": "study, light, room, work"
  },
  {
    "id": 230,
    "name": "Desk Mat",
    "price": 686,
    "stock": 13,
    "tags": "mouse, keyboard, desk, protection"
  },
  {
    "id": 231,
    "name": "Dumbbells",
    "price": 453,
    "stock": 8,
    "tags": "strength, home gym, weights, muscle"
  },
  {
    "id": 232,
    "name": "Bookshelf",
    "price": 490,
    "stock": 7,
    "tags": "storage, organization, books, display"
  },
  {
    "id": 233,
    "name": "Blue Light Glasses Silver",
    "price": 197,
    "stock": 10,
    "tags": "coding, eyes, screen, health"
  },
  {
    "id": 234,
    "name": "Wireless Keyboard Mouse Combo",
    "price": 197,
    "stock": 9,
    "tags": "work, desk, wireless, ergonomic"
  },
  {
    "id": 235,
    "name": "Bath Towel Set",
    "price": 365,
    "stock": 17,
    "tags": "bathroom, soft, absorbent, luxury"
  },
  {
    "id": 236,
    "name": "Ankle Weights",
    "price": 273,
    "stock": 12,
    "tags": "cardio, strength, workout, resistance"
  },
  {
    "id": 237,
    "name": "Blender Black",
    "price": 186,
    "stock": 4,
    "tags": "smoothies, kitchen, healthy, breakfast"
  },
  {
    "id": 238,
    "name": "USB Microphone",
    "price": 153,
    "stock": 12,
    "tags": "streaming, podcast, audio, recording"
  },
  {
    "id": 239,
    "name": "Premium Shower Curtain",
    "price": 114,
    "stock": 9,
    "tags": "bathroom, decor, waterproof, style"
  },
  {
    "id": 240,
    "name": "Security Camera 2.0",
    "price": 57,
    "stock": 1,
    "tags": "safety, monitoring, home, surveillance"
  },
  {
    "id": 241,
    "name": "Phone Case",
    "price": 158,
    "stock": 0,
    "tags": "protection, style, drop, phone"
  },
  {
    "id": 242,
    "name": "Ankle Weights Pro",
    "price": 286,
    "stock": 14,
    "tags": "cardio, strength, workout, resistance"
  },
  {
    "id": 243,
    "name": "Ultra Blue Light Glasses Black",
    "price": 229,
    "stock": 6,
    "tags": "coding, eyes, screen, health"
  },
  {
    "id": 244,
    "name": "Exercise Ball",
    "price": 472,
    "stock": 5,
    "tags": "core, balance, home gym, workout"
  },
  {
    "id": 245,
    "name": "HDMI Cable",
    "price": 39,
    "stock": 5,
    "tags": "monitor, display, gaming, streaming"
  },
  {
    "id": 246,
    "name": "Mechanical Gaming Keyboard",
    "price": 196,
    "stock": 20,
    "tags": "gaming, typing, clicky, setup"
  },
  {
    "id": 247,
    "name": "Exercise Bike",
    "price": 455,
    "stock": 3,
    "tags": "cardio, home gym, cycling, fitness"
  },
  {
    "id": 248,
    "name": "Ultra Phone Stand",
    "price": 764,
    "stock": 19,
    "tags": "desk, phone, video, hands-free"
  },
  {
    "id": 249,
    "name": "Fitness Tracker",
    "price": 228,
    "stock": 8,
    "tags": "health, steps, exercise, monitoring"
  },
  {
    "id": 250,
    "name": "Electric Kettle",
    "price": 456,
    "stock": 8,
    "tags": "tea, kitchen, fast, hot water"
  },
  {
    "id": 251,
    "name": "Premium Mechanical Gaming Keyboard",
    "price": 441,
    "stock": 11,
    "tags": "gaming, typing, clicky, setup"
  },
  {
    "id": 252,
    "name": "Smart Light Bulb 3.0",
    "price": 434,
    "stock": 14,
    "tags": "home automation, lighting, energy, ambiance"
  },
  {
    "id": 253,
    "name": "Protein Shaker Bottle",
    "price": 322,
    "stock": 6,
    "tags": "nutrition, gym, protein, fitness"
  },
  {
    "id": 254,
    "name": "LED Monitor Silver",
    "price": 18,
    "stock": 20,
    "tags": "gaming, work, display, screen"
  },
  {
    "id": 255,
    "name": "Wireless Charger Pad",
    "price": 746,
    "stock": 14,
    "tags": "phone, charging, convenient, desk"
  },
  {
    "id": 256,
    "name": "Essential USB-C Fast Charger",
    "price": 759,
    "stock": 12,
    "tags": "phone, charging, tech, portable"
  },
  {
    "id": 257,
    "name": "Vacuum Cleaner",
    "price": 180,
    "stock": 19,
    "tags": "cleaning, home, floors, maintenance"
  },
  {
    "id": 258,
    "name": "Exercise Bike",
    "price": 458,
    "stock": 17,
    "tags": "cardio, home gym, cycling, fitness"
  },
  {
    "id": 259,
    "name": "Exercise Bike",
    "price": 142,
    "stock": 14,
    "tags": "cardio, home gym, cycling, fitness"
  },
  {
    "id": 260,
    "name": "Yoga Mat Rose Gold",
    "price": 303,
    "stock": 0,
    "tags": "exercise, home gym, fitness, stretching"
  },
  {
    "id": 261,
    "name": "Cable Management Box",
    "price": 389,
    "stock": 15,
    "tags": "organization, tidy, desk, wires"
  },
  {
    "id": 262,
    "name": "Compact Jump Rope",
    "price": 350,
    "stock": 14,
    "tags": "cardio, workout, portable, fat burning"
  },
  {
    "id": 263,
    "name": "Ergonomic Office Chair",
    "price": 164,
    "stock": 14,
    "tags": "work, back pain, desk, comfort"
  },
  {
    "id": 264,
    "name": "Adjustable Kettlebell",
    "price": 325,
    "stock": 16,
    "tags": "strength, workout, versatile, training"
  },
  {
    "id": 265,
    "name": "Adjustable Kettlebell",
    "price": 373,
    "stock": 20,
    "tags": "strength, workout, versatile, training"
  },
  {
    "id": 266,
    "name": "Adjustable Kettlebell",
    "price": 69,
    "stock": 4,
    "tags": "strength, workout, versatile, training"
  },
  {
    "id": 267,
    "name": "Throw Pillow Set",
    "price": 64,
    "stock": 2,
    "tags": "comfort, decor, couch, style"
  },
  {
    "id": 268,
    "name": "Elite LED Monitor Silver",
    "price": 134,
    "stock": 4,
    "tags": "gaming, work, display, screen"
  },
  {
    "id": 269,
    "name": "Fitness Tracker",
    "price": 113,
    "stock": 15,
    "tags": "health, steps, exercise, monitoring"
  },
  {
    "id": 270,
    "name": "Laptop Stand Black",
    "price": 149,
    "stock": 9,
    "tags": "ergonomic, work, posture, desk"
  },
  {
    "id": 271,
    "name": "Mechanical Gaming Keyboard",
    "price": 576,
    "stock": 9,
    "tags": "gaming, typing, clicky, setup"
  },
  {
    "id": 272,
    "name": "Smart Kitchen Knife Set",
    "price": 215,
    "stock": 1,
    "tags": "cooking, sharp, chef, utensils"
  },
  {
    "id": 273,
    "name": "Deluxe Fitness Tracker Pro",
    "price": 619,
    "stock": 5,
    "tags": "health, steps, exercise, monitoring"
  },
  {
    "id": 274,
    "name": "Premium Pen Holder Plus",
    "price": 348,
    "stock": 20,
    "tags": "desk, organization, storage, supplies"
  },
  {
    "id": 275,
    "name": "Gym Bag",
    "price": 298,
    "stock": 16,
    "tags": "storage, travel, workout, organization"
  },
  {
    "id": 276,
    "name": "Foam Roller Plus",
    "price": 192,
    "stock": 9,
    "tags": "recovery, massage, flexibility, muscle"
  },
  {
    "id": 277,
    "name": "Elite Water Bottle with Time Marker",
    "price": 38,
    "stock": 20,
    "tags": "hydration, fitness, tracking, health"
  },
  {
    "id": 278,
    "name": "Classic Monitor Arm 2.0",
    "price": 153,
    "stock": 4,
    "tags": "desk, ergonomic, adjustable, space saving"
  },
  {
    "id": 279,
    "name": "Pull Up Bar",
    "price": 65,
    "stock": 5,
    "tags": "strength, home gym, upper body, workout"
  },
  {
    "id": 280,
    "name": "Ultra Phone Case",
    "price": 613,
    "stock": 17,
    "tags": "protection, style, drop, phone"
  },
  {
    "id": 281,
    "name": "Ab Roller White",
    "price": 38,
    "stock": 7,
    "tags": "core, abs, workout, strength"
  },
  {
    "id": 282,
    "name": "Ultra Planner Blue",
    "price": 349,
    "stock": 0,
    "tags": "productivity, planning, goals, organization"
  },
  {
    "id": 283,
    "name": "Bath Towel Set",
    "price": 434,
    "stock": 14,
    "tags": "bathroom, soft, absorbent, luxury"
  },
  {
    "id": 284,
    "name": "Smart Thermostat",
    "price": 44,
    "stock": 13,
    "tags": "energy, temperature, home automation, savings"
  },
  {
    "id": 285,
    "name": "Desk Mat Red",
    "price": 219,
    "stock": 2,
    "tags": "mouse, keyboard, desk, protection"
  },
  {
    "id": 286,
    "name": "Screen Protector",
    "price": 24,
    "stock": 11,
    "tags": "phone, protection, glass, screen"
  },
  {
    "id": 287,
    "name": "Security Camera 3.0",
    "price": 267,
    "stock": 3,
    "tags": "safety, monitoring, home, surveillance"
  },
  {
    "id": 288,
    "name": "Exercise Bike",
    "price": 462,
    "stock": 7,
    "tags": "cardio, home gym, cycling, fitness"
  },
  {
    "id": 289,
    "name": "Advanced Mechanical Gaming Keyboard",
    "price": 22,
    "stock": 14,
    "tags": "gaming, typing, clicky, setup"
  },
  {
    "id": 290,
    "name": "Blender",
    "price": 270,
    "stock": 4,
    "tags": "smoothies, kitchen, healthy, breakfast"
  },
  {
    "id": 291,
    "name": "Pro Balance Board",
    "price": 126,
    "stock": 4,
    "tags": "stability, core, workout, training"
  },
  {
    "id": 292,
    "name": "Phone Stand",
    "price": 634,
    "stock": 15,
    "tags": "desk, phone, video, hands-free"
  },
  {
    "id": 293,
    "name": "Classic Laptop Cooling Pad 2.0",
    "price": 628,
    "stock": 10,
    "tags": "gaming, work, temperature, performance"
  },
  {
    "id": 294,
    "name": "Vacuum Cleaner",
    "price": 267,
    "stock": 5,
    "tags": "cleaning, home, floors, maintenance"
  },
  {
    "id": 295,
    "name": "Yoga Block Set",
    "price": 395,
    "stock": 2,
    "tags": "flexibility, yoga, support, stretching"
  },
  {
    "id": 296,
    "name": "Mechanical Gaming Keyboard",
    "price": 778,
    "stock": 12,
    "tags": "gaming, typing, clicky, setup"
  },
  {
    "id": 297,
    "name": "Vacuum Cleaner Plus",
    "price": 209,
    "stock": 5,
    "tags": "cleaning, home, floors, maintenance"
  },
  {
    "id": 298,
    "name": "Premium Running Armband",
    "price": 310,
    "stock": 5,
    "tags": "phone, jogging, music, hands-free"
  },
  {
    "id": 299,
    "name": "Classic Ab Roller 2.0",
    "price": 188,
    "stock": 12,
    "tags": "core, abs, workout, strength"
  },
  {
    "id": 300,
    "name": "Elite Thermal Insulated Flask Silver",
    "price": 463,
    "stock": 11,
    "tags": "hiking, cold, winter, outdoor"
  },
  {
    "id": 301,
    "name": "Elite Bluetooth Speaker Gray 2.0",
    "price": 385,
    "stock": 4,
    "tags": "music, outdoor, party, portable"
  },
  {
    "id": 302,
    "name": "Compact Coffee Maker",
    "price": 271,
    "stock": 20,
    "tags": "morning, kitchen, caffeine, brewing"
  },
  {
    "id": 303,
    "name": "Air Fryer",
    "price": 550,
    "stock": 19,
    "tags": "cooking, healthy, kitchen, crispy"
  },
  {
    "id": 304,
    "name": "Jump Rope",
    "price": 490,
    "stock": 2,
    "tags": "cardio, workout, portable, fat burning"
  },
  {
    "id": 305,
    "name": "Resistance Bands Rose Gold 3.0",
    "price": 170,
    "stock": 5,
    "tags": "workout, strength, portable, exercise"
  },
  {
    "id": 306,
    "name": "Planner",
    "price": 231,
    "stock": 19,
    "tags": "productivity, planning, goals, organization"
  },
  {
    "id": 307,
    "name": "Smart Electric Kettle",
    "price": 324,
    "stock": 1,
    "tags": "tea, kitchen, fast, hot water"
  },
  {
    "id": 308,
    "name": "Blue Light Glasses Green",
    "price": 431,
    "stock": 1,
    "tags": "coding, eyes, screen, health"
  },
  {
    "id": 309,
    "name": "VR Headset",
    "price": 197,
    "stock": 5,
    "tags": "gaming, virtual reality, immersive, entertainment"
  },
  {
    "id": 310,
    "name": "Wireless Earbuds Green",
    "price": 273,
    "stock": 10,
    "tags": "music, running, commute, workout"
  },
  {
    "id": 311,
    "name": "Elite LED Desk Lamp",
    "price": 474,
    "stock": 17,
    "tags": "study, light, room, work"
  },
  {
    "id": 312,
    "name": "Exercise Bike White Max",
    "price": 384,
    "stock": 16,
    "tags": "cardio, home gym, cycling, fitness"
  },
  {
    "id": 313,
    "name": "Phone Case White",
    "price": 282,
    "stock": 4,
    "tags": "protection, style, drop, phone"
  },
  {
    "id": 314,
    "name": "Wireless Earbuds",
    "price": 347,
    "stock": 16,
    "tags": "music, running, commute, workout"
  },
  {
    "id": 315,
    "name": "Classic Laptop Cooling Pad Red",
    "price": 617,
    "stock": 12,
    "tags": "gaming, work, temperature, performance"
  },
  {
    "id": 316,
    "name": "Wireless Charger Pad",
    "price": 432,
    "stock": 12,
    "tags": "phone, charging, convenient, desk"
  },
  {
    "id": 317,
    "name": "Laptop Cooling Pad",
    "price": 124,
    "stock": 8,
    "tags": "gaming, work, temperature, performance"
  },
  {
    "id": 318,
    "name": "Protein Shaker Bottle",
    "price": 218,
    "stock": 1,
    "tags": "nutrition, gym, protein, fitness"
  },
  {
    "id": 319,
    "name": "Advanced Smart Thermostat Gray",
    "price": 539,
    "stock": 17,
    "tags": "energy, temperature, home automation, savings"
  },
  {
    "id": 320,
    "name": "Sticky Notes",
    "price": 383,
    "stock": 7,
    "tags": "reminders, planning, organization, notes"
  },
  {
    "id": 321,
    "name": "Cutting Board",
    "price": 149,
    "stock": 16,
    "tags": "kitchen, cooking, food prep, durable"
  },
  {
    "id": 322,
    "name": "Pull Up Bar",
    "price": 64,
    "stock": 14,
    "tags": "strength, home gym, upper body, workout"
  },
  {
    "id": 323,
    "name": "Laptop Stand",
    "price": 69,
    "stock": 18,
    "tags": "ergonomic, work, posture, desk"
  },
  {
    "id": 324,
    "name": "Smart Cable Management Box Green",
    "price": 450,
    "stock": 2,
    "tags": "organization, tidy, desk, wires"
  },
  {
    "id": 325,
    "name": "Filing Cabinet",
    "price": 196,
    "stock": 13,
    "tags": "storage, organization, office, documents"
  },
  {
    "id": 326,
    "name": "Jump Rope",
    "price": 144,
    "stock": 17,
    "tags": "cardio, workout, portable, fat burning"
  },
  {
    "id": 327,
    "name": "Classic Desk Organizer",
    "price": 47,
    "stock": 3,
    "tags": "productivity, storage, tidy, workspace"
  },
  {
    "id": 328,
    "name": "Balance Board",
    "price": 375,
    "stock": 7,
    "tags": "stability, core, workout, training"
  },
  {
    "id": 329,
    "name": "Coffee Maker",
    "price": 130,
    "stock": 19,
    "tags": "morning, kitchen, caffeine, brewing"
  },
  {
    "id": 330,
    "name": "Air Purifier Black 3.0",
    "price": 152,
    "stock": 16,
    "tags": "allergies, clean air, health, home"
  },
  {
    "id": 331,
    "name": "Resistance Bands",
    "price": 433,
    "stock": 6,
    "tags": "workout, strength, portable, exercise"
  },
  {
    "id": 332,
    "name": "Essential Wireless Bluetooth Headphones",
    "price": 342,
    "stock": 10,
    "tags": "music, audio, wireless, travel"
  },
  {
    "id": 333,
    "name": "Ergonomic Office Chair",
    "price": 31,
    "stock": 1,
    "tags": "work, back pain, desk, comfort"
  },
  {
    "id": 334,
    "name": "Coffee Maker",
    "price": 518,
    "stock": 10,
    "tags": "morning, kitchen, caffeine, brewing"
  },
  {
    "id": 335,
    "name": "Screen Protector",
    "price": 259,
    "stock": 19,
    "tags": "phone, protection, glass, screen"
  },
  {
    "id": 336,
    "name": "Desk Organizer",
    "price": 300,
    "stock": 19,
    "tags": "productivity, storage, tidy, workspace"
  },
  {
    "id": 337,
    "name": "Wireless Bluetooth Headphones Blue",
    "price": 703,
    "stock": 16,
    "tags": "music, audio, wireless, travel"
  },
  {
    "id": 338,
    "name": "Smart Yoga Mat",
    "price": 309,
    "stock": 15,
    "tags": "exercise, home gym, fitness, stretching"
  },
  {
    "id": 339,
    "name": "Pro Resistance Bands",
    "price": 335,
    "stock": 9,
    "tags": "workout, strength, portable, exercise"
  },
  {
    "id": 340,
    "name": "Exercise Ball",
    "price": 25,
    "stock": 10,
    "tags": "core, balance, home gym, workout"
  },
  {
    "id": 341,
    "name": "Screen Protector",
    "price": 611,
    "stock": 11,
    "tags": "phone, protection, glass, screen"
  },
  {
    "id": 342,
    "name": "Cutting Board",
    "price": 256,
    "stock": 13,
    "tags": "kitchen, cooking, food prep, durable"
  },
  {
    "id": 343,
    "name": "Pen Holder",
    "price": 580,
    "stock": 13,
    "tags": "desk, organization, storage, supplies"
  },
  {
    "id": 344,
    "name": "Weighted Blanket Blue",
    "price": 121,
    "stock": 9,
    "tags": "sleep, anxiety, comfort, relaxation"
  },
  {
    "id": 345,
    "name": "Jump Rope",
    "price": 342,
    "stock": 17,
    "tags": "cardio, workout, portable, fat burning"
  },
  {
    "id": 346,
    "name": "Classic Filing Cabinet",
    "price": 368,
    "stock": 8,
    "tags": "storage, organization, office, documents"
  },
  {
    "id": 347,
    "name": "Kitchen Knife Set Green",
    "price": 424,
    "stock": 19,
    "tags": "cooking, sharp, chef, utensils"
  },
  {
    "id": 348,
    "name": "Treadmill Plus",
    "price": 286,
    "stock": 18,
    "tags": "running, cardio, home gym, exercise"
  },
  {
    "id": 349,
    "name": "Smart Coffee Maker Blue",
    "price": 85,
    "stock": 7,
    "tags": "morning, kitchen, caffeine, brewing"
  },
  {
    "id": 350,
    "name": "Coffee Maker",
    "price": 24,
    "stock": 5,
    "tags": "morning, kitchen, caffeine, brewing"
  },
  {
    "id": 351,
    "name": "Pull Up Bar",
    "price": 241,
    "stock": 5,
    "tags": "strength, home gym, upper body, workout"
  },
  {
    "id": 352,
    "name": "Running Armband",
    "price": 405,
    "stock": 1,
    "tags": "phone, jogging, music, hands-free"
  },
  {
    "id": 353,
    "name": "Essential HDMI Cable",
    "price": 688,
    "stock": 4,
    "tags": "monitor, display, gaming, streaming"
  },
  {
    "id": 354,
    "name": "Laptop Stand",
    "price": 471,
    "stock": 14,
    "tags": "ergonomic, work, posture, desk"
  },
  {
    "id": 355,
    "name": "Laptop Cooling Pad Silver",
    "price": 105,
    "stock": 14,
    "tags": "gaming, work, temperature, performance"
  },
  {
    "id": 356,
    "name": "USB Microphone",
    "price": 296,
    "stock": 17,
    "tags": "streaming, podcast, audio, recording"
  },
  {
    "id": 357,
    "name": "Compact Foam Roller",
    "price": 275,
    "stock": 14,
    "tags": "recovery, massage, flexibility, muscle"
  },
  {
    "id": 358,
    "name": "Classic Running Armband",
    "price": 125,
    "stock": 3,
    "tags": "phone, jogging, music, hands-free"
  },
  {
    "id": 359,
    "name": "Yoga Block Set",
    "price": 124,
    "stock": 14,
    "tags": "flexibility, yoga, support, stretching"
  },
  {
    "id": 360,
    "name": "Thermal Insulated Flask",
    "price": 72,
    "stock": 9,
    "tags": "hiking, cold, winter, outdoor"
  },
  {
    "id": 361,
    "name": "Classic Sticky Notes Red",
    "price": 528,
    "stock": 1,
    "tags": "reminders, planning, organization, notes"
  },
  {
    "id": 362,
    "name": "Stainless Steel Water Bottle",
    "price": 106,
    "stock": 12,
    "tags": "hydration, eco-friendly, outdoor, sports"
  },
  {
    "id": 363,
    "name": "Coffee Maker",
    "price": 304,
    "stock": 15,
    "tags": "morning, kitchen, caffeine, brewing"
  },
  {
    "id": 364,
    "name": "Cutting Board Red",
    "price": 346,
    "stock": 5,
    "tags": "kitchen, cooking, food prep, durable"
  },
  {
    "id": 365,
    "name": "Pro Laptop Stand Red",
    "price": 41,
    "stock": 9,
    "tags": "ergonomic, work, posture, desk"
  },
  {
    "id": 366,
    "name": "USB Microphone",
    "price": 675,
    "stock": 1,
    "tags": "streaming, podcast, audio, recording"
  },
  {
    "id": 367,
    "name": "Pro Screen Protector",
    "price": 374,
    "stock": 11,
    "tags": "phone, protection, glass, screen"
  },
  {
    "id": 368,
    "name": "Elite USB Microphone",
    "price": 148,
    "stock": 15,
    "tags": "streaming, podcast, audio, recording"
  },
  {
    "id": 369,
    "name": "Bed Sheet Set",
    "price": 294,
    "stock": 7,
    "tags": "bedroom, comfort, sleep, cotton"
  },
  {
    "id": 370,
    "name": "Ultra Wireless Bluetooth Headphones",
    "price": 51,
    "stock": 5,
    "tags": "music, audio, wireless, travel"
  },
  {
    "id": 371,
    "name": "Humidifier",
    "price": 464,
    "stock": 8,
    "tags": "air, health, sleep, dry skin"
  },
  {
    "id": 372,
    "name": "Premium Bath Towel Set",
    "price": 136,
    "stock": 10,
    "tags": "bathroom, soft, absorbent, luxury"
  },
  {
    "id": 373,
    "name": "Essential Whiteboard",
    "price": 388,
    "stock": 11,
    "tags": "planning, brainstorming, office, notes"
  },
  {
    "id": 374,
    "name": "Ultra Fitness Tracker",
    "price": 697,
    "stock": 8,
    "tags": "health, steps, exercise, monitoring"
  },
  {
    "id": 375,
    "name": "Compact Workout Gloves",
    "price": 378,
    "stock": 2,
    "tags": "grip, protection, lifting, gym"
  },
  {
    "id": 376,
    "name": "Ultra Foam Roller 3.0",
    "price": 119,
    "stock": 10,
    "tags": "recovery, massage, flexibility, muscle"
  },
  {
    "id": 377,
    "name": "Essential VR Headset Red",
    "price": 770,
    "stock": 3,
    "tags": "gaming, virtual reality, immersive, entertainment"
  },
  {
    "id": 378,
    "name": "Protein Shaker Bottle",
    "price": 426,
    "stock": 3,
    "tags": "nutrition, gym, protein, fitness"
  },
  {
    "id": 379,
    "name": "Thermal Insulated Flask",
    "price": 535,
    "stock": 3,
    "tags": "hiking, cold, winter, outdoor"
  },
  {
    "id": 380,
    "name": "Compact Massage Gun",
    "price": 266,
    "stock": 19,
    "tags": "recovery, muscle, relaxation, soreness"
  },
  {
    "id": 381,
    "name": "Premium Thermal Insulated Flask",
    "price": 78,
    "stock": 15,
    "tags": "hiking, cold, winter, outdoor"
  },
  {
    "id": 382,
    "name": "Deluxe Running Armband",
    "price": 149,
    "stock": 2,
    "tags": "phone, jogging, music, hands-free"
  },
  {
    "id": 383,
    "name": "Yoga Block Set Red",
    "price": 138,
    "stock": 18,
    "tags": "flexibility, yoga, support, stretching"
  },
  {
    "id": 384,
    "name": "Pro VR Headset Rose Gold",
    "price": 687,
    "stock": 15,
    "tags": "gaming, virtual reality, immersive, entertainment"
  },
  {
    "id": 385,
    "name": "Kitchen Knife Set Black",
    "price": 101,
    "stock": 16,
    "tags": "cooking, sharp, chef, utensils"
  },
  {
    "id": 386,
    "name": "Ultra Bluetooth Speaker",
    "price": 128,
    "stock": 4,
    "tags": "music, outdoor, party, portable"
  },
  {
    "id": 387,
    "name": "Laptop Stand",
    "price": 623,
    "stock": 16,
    "tags": "ergonomic, work, posture, desk"
  },
  {
    "id": 388,
    "name": "Pro Foam Roller",
    "price": 465,
    "stock": 8,
    "tags": "recovery, massage, flexibility, muscle"
  },
  {
    "id": 389,
    "name": "Pen Holder",
    "price": 311,
    "stock": 2,
    "tags": "desk, organization, storage, supplies"
  },
  {
    "id": 390,
    "name": "Pro Blender",
    "price": 55,
    "stock": 9,
    "tags": "smoothies, kitchen, healthy, breakfast"
  },
  {
    "id": 391,
    "name": "Smart Yoga Block Set Red Max",
    "price": 75,
    "stock": 14,
    "tags": "flexibility, yoga, support, stretching"
  },
  {
    "id": 392,
    "name": "Weighted Blanket",
    "price": 289,
    "stock": 16,
    "tags": "sleep, anxiety, comfort, relaxation"
  },
  {
    "id": 393,
    "name": "Premium Vacuum Cleaner",
    "price": 228,
    "stock": 8,
    "tags": "cleaning, home, floors, maintenance"
  },
  {
    "id": 394,
    "name": "Humidifier",
    "price": 52,
    "stock": 14,
    "tags": "air, health, sleep, dry skin"
  },
  {
    "id": 395,
    "name": "Blender",
    "price": 581,
    "stock": 20,
    "tags": "smoothies, kitchen, healthy, breakfast"
  },
  {
    "id": 396,
    "name": "Phone Case",
    "price": 537,
    "stock": 14,
    "tags": "protection, style, drop, phone"
  },
  {
    "id": 397,
    "name": "Smart Thermostat",
    "price": 273,
    "stock": 6,
    "tags": "energy, temperature, home automation, savings"
  },
  {
    "id": 398,
    "name": "Blue Light Glasses",
    "price": 281,
    "stock": 12,
    "tags": "coding, eyes, screen, health"
  },
  {
    "id": 399,
    "name": "Compact Standing Desk Green",
    "price": 531,
    "stock": 10,
    "tags": "health, work, adjustable, ergonomic"
  },
  {
    "id": 400,
    "name": "Ultra Vacuum Cleaner Red",
    "price": 103,
    "stock": 2,
    "tags": "cleaning, home, floors, maintenance"
  },
  {
    "id": 401,
    "name": "Kitchen Knife Set",
    "price": 561,
    "stock": 19,
    "tags": "cooking, sharp, chef, utensils"
  },
  {
    "id": 402,
    "name": "Premium Ergonomic Office Chair",
    "price": 191,
    "stock": 3,
    "tags": "work, back pain, desk, comfort"
  },
  {
    "id": 403,
    "name": "Advanced Whiteboard Plus",
    "price": 429,
    "stock": 0,
    "tags": "planning, brainstorming, office, notes"
  },
  {
    "id": 404,
    "name": "Massage Gun Red",
    "price": 315,
    "stock": 17,
    "tags": "recovery, muscle, relaxation, soreness"
  },
  {
    "id": 405,
    "name": "Running Armband Black",
    "price": 365,
    "stock": 1,
    "tags": "phone, jogging, music, hands-free"
  },
  {
    "id": 406,
    "name": "USB-C Fast Charger Blue",
    "price": 756,
    "stock": 0,
    "tags": "phone, charging, tech, portable"
  },
  {
    "id": 407,
    "name": "Compact Fitness Tracker",
    "price": 766,
    "stock": 10,
    "tags": "health, steps, exercise, monitoring"
  },
  {
    "id": 408,
    "name": "Wireless Bluetooth Headphones",
    "price": 625,
    "stock": 15,
    "tags": "music, audio, wireless, travel"
  },
  {
    "id": 409,
    "name": "Ergonomic Mouse Pad",
    "price": 426,
    "stock": 5,
    "tags": "wrist support, comfort, desk, gaming"
  },
  {
    "id": 410,
    "name": "USB-C Fast Charger Green",
    "price": 243,
    "stock": 4,
    "tags": "phone, charging, tech, portable"
  },
  {
    "id": 411,
    "name": "Pro LED Desk Lamp",
    "price": 231,
    "stock": 14,
    "tags": "study, light, room, work"
  },
  {
    "id": 412,
    "name": "Compact USB-C Fast Charger",
    "price": 244,
    "stock": 10,
    "tags": "phone, charging, tech, portable"
  },
  {
    "id": 413,
    "name": "Elite VR Headset",
    "price": 363,
    "stock": 8,
    "tags": "gaming, virtual reality, immersive, entertainment"
  },
  {
    "id": 414,
    "name": "Ultra Cable Management Box",
    "price": 524,
    "stock": 20,
    "tags": "organization, tidy, desk, wires"
  },
  {
    "id": 415,
    "name": "Advanced Mechanical Gaming Keyboard",
    "price": 268,
    "stock": 14,
    "tags": "gaming, typing, clicky, setup"
  },
  {
    "id": 416,
    "name": "Yoga Block Set Red",
    "price": 311,
    "stock": 7,
    "tags": "flexibility, yoga, support, stretching"
  },
  {
    "id": 417,
    "name": "Laptop Stand 2.0",
    "price": 667,
    "stock": 13,
    "tags": "ergonomic, work, posture, desk"
  },
  {
    "id": 418,
    "name": "Humidifier 2.0",
    "price": 97,
    "stock": 5,
    "tags": "air, health, sleep, dry skin"
  },
  {
    "id": 419,
    "name": "Compact VR Headset Silver",
    "price": 388,
    "stock": 12,
    "tags": "gaming, virtual reality, immersive, entertainment"
  },
  {
    "id": 420,
    "name": "Ab Roller",
    "price": 33,
    "stock": 16,
    "tags": "core, abs, workout, strength"
  },
  {
    "id": 421,
    "name": "Foam Roller",
    "price": 23,
    "stock": 9,
    "tags": "recovery, massage, flexibility, muscle"
  },
  {
    "id": 422,
    "name": "Fitness Tracker Green",
    "price": 35,
    "stock": 18,
    "tags": "health, steps, exercise, monitoring"
  },
  {
    "id": 423,
    "name": "Blender",
    "price": 245,
    "stock": 6,
    "tags": "smoothies, kitchen, healthy, breakfast"
  },
  {
    "id": 424,
    "name": "Sticky Notes",
    "price": 191,
    "stock": 13,
    "tags": "reminders, planning, organization, notes"
  },
  {
    "id": 425,
    "name": "Essential Wireless Earbuds",
    "price": 532,
    "stock": 12,
    "tags": "music, running, commute, workout"
  },
  {
    "id": 426,
    "name": "Portable Power Bank Red",
    "price": 200,
    "stock": 1,
    "tags": "travel, phone, battery, tech"
  },
  {
    "id": 427,
    "name": "Smart Thermostat Silver",
    "price": 302,
    "stock": 2,
    "tags": "energy, temperature, home automation, savings"
  },
  {
    "id": 428,
    "name": "Essential Foam Roller",
    "price": 323,
    "stock": 18,
    "tags": "recovery, massage, flexibility, muscle"
  },
  {
    "id": 429,
    "name": "LED Desk Lamp",
    "price": 365,
    "stock": 6,
    "tags": "study, light, room, work"
  },
  {
    "id": 430,
    "name": "Pro Gym Bag",
    "price": 46,
    "stock": 0,
    "tags": "storage, travel, workout, organization"
  },
  {
    "id": 431,
    "name": "USB Microphone",
    "price": 466,
    "stock": 14,
    "tags": "streaming, podcast, audio, recording"
  },
  {
    "id": 432,
    "name": "Ultra Cutting Board Silver",
    "price": 306,
    "stock": 1,
    "tags": "kitchen, cooking, food prep, durable"
  },
  {
    "id": 433,
    "name": "Wireless Keyboard Mouse Combo",
    "price": 223,
    "stock": 16,
    "tags": "work, desk, wireless, ergonomic"
  },
  {
    "id": 434,
    "name": "Blue Light Glasses",
    "price": 88,
    "stock": 10,
    "tags": "coding, eyes, screen, health"
  },
  {
    "id": 435,
    "name": "Advanced Kitchen Knife Set",
    "price": 227,
    "stock": 1,
    "tags": "cooking, sharp, chef, utensils"
  },
  {
    "id": 436,
    "name": "Robot Vacuum Pro",
    "price": 196,
    "stock": 5,
    "tags": "automated, cleaning, smart home, convenient"
  },
  {
    "id": 437,
    "name": "Vacuum Cleaner",
    "price": 218,
    "stock": 14,
    "tags": "cleaning, home, floors, maintenance"
  },
  {
    "id": 438,
    "name": "Balance Board",
    "price": 343,
    "stock": 2,
    "tags": "stability, core, workout, training"
  },
  {
    "id": 439,
    "name": "Essential Cutting Board",
    "price": 62,
    "stock": 3,
    "tags": "kitchen, cooking, food prep, durable"
  },
  {
    "id": 440,
    "name": "Standing Desk",
    "price": 371,
    "stock": 4,
    "tags": "health, work, adjustable, ergonomic"
  },
  {
    "id": 441,
    "name": "Compact Stapler",
    "price": 613,
    "stock": 10,
    "tags": "office supplies, documents, desk, organization"
  },
  {
    "id": 442,
    "name": "Plant for Desk",
    "price": 458,
    "stock": 1,
    "tags": "decor, air quality, office, nature"
  },
  {
    "id": 443,
    "name": "Blender",
    "price": 434,
    "stock": 0,
    "tags": "smoothies, kitchen, healthy, breakfast"
  },
  {
    "id": 444,
    "name": "Essential Kitchen Knife Set",
    "price": 496,
    "stock": 15,
    "tags": "cooking, sharp, chef, utensils"
  },
  {
    "id": 445,
    "name": "4K Webcam Red",
    "price": 290,
    "stock": 4,
    "tags": "streaming, video, work, meetings"
  },
  {
    "id": 446,
    "name": "Kitchen Knife Set",
    "price": 298,
    "stock": 4,
    "tags": "cooking, sharp, chef, utensils"
  },
  {
    "id": 447,
    "name": "Smart Watch",
    "price": 189,
    "stock": 20,
    "tags": "fitness, health, notifications, wearable"
  },
  {
    "id": 448,
    "name": "Premium Adjustable Kettlebell",
    "price": 258,
    "stock": 17,
    "tags": "strength, workout, versatile, training"
  },
  {
    "id": 449,
    "name": "Yoga Mat",
    "price": 250,
    "stock": 1,
    "tags": "exercise, home gym, fitness, stretching"
  },
  {
    "id": 450,
    "name": "Water Bottle with Time Marker",
    "price": 174,
    "stock": 8,
    "tags": "hydration, fitness, tracking, health"
  },
  {
    "id": 451,
    "name": "Bookshelf",
    "price": 540,
    "stock": 18,
    "tags": "storage, organization, books, display"
  },
  {
    "id": 452,
    "name": "Elite 4K Webcam",
    "price": 162,
    "stock": 14,
    "tags": "streaming, video, work, meetings"
  },
  {
    "id": 453,
    "name": "Jump Rope",
    "price": 258,
    "stock": 18,
    "tags": "cardio, workout, portable, fat burning"
  },
  {
    "id": 454,
    "name": "Blue Light Glasses",
    "price": 201,
    "stock": 0,
    "tags": "coding, eyes, screen, health"
  },
  {
    "id": 455,
    "name": "Smart Watch",
    "price": 322,
    "stock": 19,
    "tags": "fitness, health, notifications, wearable"
  },
  {
    "id": 456,
    "name": "Protein Shaker Bottle Gray",
    "price": 189,
    "stock": 14,
    "tags": "nutrition, gym, protein, fitness"
  },
  {
    "id": 457,
    "name": "Elite Protein Shaker Bottle Plus",
    "price": 467,
    "stock": 4,
    "tags": "nutrition, gym, protein, fitness"
  },
  {
    "id": 458,
    "name": "Wireless Bluetooth Headphones",
    "price": 54,
    "stock": 4,
    "tags": "music, audio, wireless, travel"
  },
  {
    "id": 459,
    "name": "Coffee Maker",
    "price": 493,
    "stock": 10,
    "tags": "morning, kitchen, caffeine, brewing"
  },
  {
    "id": 460,
    "name": "Vacuum Cleaner",
    "price": 466,
    "stock": 19,
    "tags": "cleaning, home, floors, maintenance"
  },
  {
    "id": 461,
    "name": "Essential Weighted Blanket",
    "price": 506,
    "stock": 8,
    "tags": "sleep, anxiety, comfort, relaxation"
  },
  {
    "id": 462,
    "name": "Weighted Blanket",
    "price": 151,
    "stock": 13,
    "tags": "sleep, anxiety, comfort, relaxation"
  },
  {
    "id": 463,
    "name": "Plant for Desk",
    "price": 369,
    "stock": 8,
    "tags": "decor, air quality, office, nature"
  },
  {
    "id": 464,
    "name": "Smart Sticky Notes",
    "price": 108,
    "stock": 2,
    "tags": "reminders, planning, organization, notes"
  },
  {
    "id": 465,
    "name": "Blender",
    "price": 122,
    "stock": 16,
    "tags": "smoothies, kitchen, healthy, breakfast"
  },
  {
    "id": 466,
    "name": "Standing Desk",
    "price": 69,
    "stock": 1,
    "tags": "health, work, adjustable, ergonomic"
  },
  {
    "id": 467,
    "name": "Bookshelf",
    "price": 635,
    "stock": 11,
    "tags": "storage, organization, books, display"
  },
  {
    "id": 468,
    "name": "Pen Holder Silver",
    "price": 102,
    "stock": 20,
    "tags": "desk, organization, storage, supplies"
  },
  {
    "id": 469,
    "name": "USB-C Fast Charger",
    "price": 412,
    "stock": 8,
    "tags": "phone, charging, tech, portable"
  },
  {
    "id": 470,
    "name": "Balance Board White",
    "price": 337,
    "stock": 2,
    "tags": "stability, core, workout, training"
  },
  {
    "id": 471,
    "name": "Cutting Board",
    "price": 65,
    "stock": 4,
    "tags": "kitchen, cooking, food prep, durable"
  },
  {
    "id": 472,
    "name": "Laptop Cooling Pad Pro",
    "price": 455,
    "stock": 1,
    "tags": "gaming, work, temperature, performance"
  },
  {
    "id": 473,
    "name": "Water Bottle with Time Marker",
    "price": 473,
    "stock": 17,
    "tags": "hydration, fitness, tracking, health"
  },
  {
    "id": 474,
    "name": "Bath Towel Set",
    "price": 91,
    "stock": 0,
    "tags": "bathroom, soft, absorbent, luxury"
  },
  {
    "id": 475,
    "name": "Throw Pillow Set",
    "price": 134,
    "stock": 13,
    "tags": "comfort, decor, couch, style"
  },
  {
    "id": 476,
    "name": "Classic Foam Roller",
    "price": 414,
    "stock": 3,
    "tags": "recovery, massage, flexibility, muscle"
  },
  {
    "id": 477,
    "name": "Pro Laptop Stand",
    "price": 24,
    "stock": 3,
    "tags": "ergonomic, work, posture, desk"
  },
  {
    "id": 478,
    "name": "Weighted Blanket",
    "price": 69,
    "stock": 14,
    "tags": "sleep, anxiety, comfort, relaxation"
  },
  {
    "id": 479,
    "name": "Advanced LED Monitor",
    "price": 271,
    "stock": 12,
    "tags": "gaming, work, display, screen"
  },
  {
    "id": 480,
    "name": "Wireless Gaming Mouse",
    "price": 53,
    "stock": 18,
    "tags": "gaming, pc, precision, setup"
  },
  {
    "id": 481,
    "name": "Ankle Weights",
    "price": 238,
    "stock": 1,
    "tags": "cardio, strength, workout, resistance"
  },
  {
    "id": 482,
    "name": "Classic Ankle Weights",
    "price": 52,
    "stock": 2,
    "tags": "cardio, strength, workout, resistance"
  },
  {
    "id": 483,
    "name": "Thermal Insulated Flask Black",
    "price": 90,
    "stock": 20,
    "tags": "hiking, cold, winter, outdoor"
  },
  {
    "id": 484,
    "name": "Noise Cancelling Earbuds",
    "price": 482,
    "stock": 1,
    "tags": "travel, music, focus, work"
  },
  {
    "id": 485,
    "name": "Essential Smart Light Bulb",
    "price": 169,
    "stock": 12,
    "tags": "home automation, lighting, energy, ambiance"
  },
  {
    "id": 486,
    "name": "Deluxe Yoga Mat Blue",
    "price": 373,
    "stock": 19,
    "tags": "exercise, home gym, fitness, stretching"
  },
  {
    "id": 487,
    "name": "4K Webcam",
    "price": 638,
    "stock": 4,
    "tags": "streaming, video, work, meetings"
  },
  {
    "id": 488,
    "name": "Workout Gloves Black",
    "price": 19,
    "stock": 18,
    "tags": "grip, protection, lifting, gym"
  },
  {
    "id": 489,
    "name": "Ultra Sticky Notes",
    "price": 555,
    "stock": 19,
    "tags": "reminders, planning, organization, notes"
  },
  {
    "id": 490,
    "name": "Ultra Ankle Weights Silver",
    "price": 320,
    "stock": 10,
    "tags": "cardio, strength, workout, resistance"
  },
  {
    "id": 491,
    "name": "Weighted Blanket",
    "price": 511,
    "stock": 17,
    "tags": "sleep, anxiety, comfort, relaxation"
  },
  {
    "id": 492,
    "name": "Bath Towel Set",
    "price": 580,
    "stock": 15,
    "tags": "bathroom, soft, absorbent, luxury"
  },
  {
    "id": 493,
    "name": "Pro Running Armband",
    "price": 26,
    "stock": 16,
    "tags": "phone, jogging, music, hands-free"
  },
  {
    "id": 494,
    "name": "Pro Noise Cancelling Earbuds",
    "price": 256,
    "stock": 15,
    "tags": "travel, music, focus, work"
  },
  {
    "id": 495,
    "name": "Portable Power Bank Gray",
    "price": 348,
    "stock": 20,
    "tags": "travel, phone, battery, tech"
  },
  {
    "id": 496,
    "name": "Phone Case",
    "price": 135,
    "stock": 17,
    "tags": "protection, style, drop, phone"
  },
  {
    "id": 497,
    "name": "USB-C Fast Charger",
    "price": 374,
    "stock": 13,
    "tags": "phone, charging, tech, portable"
  },
  {
    "id": 498,
    "name": "Essential Paper Shredder",
    "price": 661,
    "stock": 15,
    "tags": "security, privacy, documents, office"
  },
  {
    "id": 499,
    "name": "Pro Plant for Desk Rose Gold",
    "price": 434,
    "stock": 16,
    "tags": "decor, air quality, office, nature"
  },
  {
    "id": 500,
    "name": "Water Bottle with Time Marker White 3.0",
    "price": 254,
    "stock": 3,
    "tags": "hydration, fitness, tracking, health"
  },
  {
    "id": 501,
    "name": "Elite Smart Watch 3.0",
    "price": 350,
    "stock": 4,
    "tags": "fitness, health, notifications, wearable"
  },
  {
    "id": 502,
    "name": "Fitness Tracker",
    "price": 743,
    "stock": 14,
    "tags": "health, steps, exercise, monitoring"
  },
  {
    "id": 503,
    "name": "Protein Shaker Bottle",
    "price": 62,
    "stock": 19,
    "tags": "nutrition, gym, protein, fitness"
  },
  {
    "id": 504,
    "name": "Humidifier",
    "price": 116,
    "stock": 18,
    "tags": "air, health, sleep, dry skin"
  },
  {
    "id": 505,
    "name": "Deluxe Smart Watch",
    "price": 416,
    "stock": 7,
    "tags": "fitness, health, notifications, wearable"
  },
  {
    "id": 506,
    "name": "Laptop Cooling Pad",
    "price": 483,
    "stock": 17,
    "tags": "gaming, work, temperature, performance"
  },
  {
    "id": 507,
    "name": "Essential Exercise Bike",
    "price": 492,
    "stock": 11,
    "tags": "cardio, home gym, cycling, fitness"
  },
  {
    "id": 508,
    "name": "Compact Mechanical Gaming Keyboard",
    "price": 520,
    "stock": 15,
    "tags": "gaming, typing, clicky, setup"
  },
  {
    "id": 509,
    "name": "Adjustable Kettlebell",
    "price": 132,
    "stock": 4,
    "tags": "strength, workout, versatile, training"
  },
  {
    "id": 510,
    "name": "Mechanical Gaming Keyboard",
    "price": 150,
    "stock": 2,
    "tags": "gaming, typing, clicky, setup"
  },
  {
    "id": 511,
    "name": "Ergonomic Office Chair",
    "price": 685,
    "stock": 11,
    "tags": "work, back pain, desk, comfort"
  },
  {
    "id": 512,
    "name": "Coffee Maker",
    "price": 526,
    "stock": 20,
    "tags": "morning, kitchen, caffeine, brewing"
  },
  {
    "id": 513,
    "name": "Workout Gloves Plus",
    "price": 229,
    "stock": 13,
    "tags": "grip, protection, lifting, gym"
  },
  {
    "id": 514,
    "name": "Whiteboard",
    "price": 167,
    "stock": 2,
    "tags": "planning, brainstorming, office, notes"
  },
  {
    "id": 515,
    "name": "Exercise Bike",
    "price": 62,
    "stock": 5,
    "tags": "cardio, home gym, cycling, fitness"
  },
  {
    "id": 516,
    "name": "Premium Sticky Notes Rose Gold",
    "price": 305,
    "stock": 2,
    "tags": "reminders, planning, organization, notes"
  },
  {
    "id": 517,
    "name": "Filing Cabinet White",
    "price": 390,
    "stock": 5,
    "tags": "storage, organization, office, documents"
  },
  {
    "id": 518,
    "name": "Essential LED Desk Lamp",
    "price": 47,
    "stock": 8,
    "tags": "study, light, room, work"
  },
  {
    "id": 519,
    "name": "Deluxe Electric Kettle",
    "price": 370,
    "stock": 7,
    "tags": "tea, kitchen, fast, hot water"
  },
  {
    "id": 520,
    "name": "Adjustable Kettlebell",
    "price": 319,
    "stock": 9,
    "tags": "strength, workout, versatile, training"
  },
  {
    "id": 521,
    "name": "Desk Organizer Pro",
    "price": 191,
    "stock": 14,
    "tags": "productivity, storage, tidy, workspace"
  },
  {
    "id": 522,
    "name": "Filing Cabinet",
    "price": 70,
    "stock": 1,
    "tags": "storage, organization, office, documents"
  },
  {
    "id": 523,
    "name": "Pro Screen Protector",
    "price": 153,
    "stock": 19,
    "tags": "phone, protection, glass, screen"
  },
  {
    "id": 524,
    "name": "Bed Sheet Set",
    "price": 571,
    "stock": 7,
    "tags": "bedroom, comfort, sleep, cotton"
  },
  {
    "id": 525,
    "name": "Treadmill",
    "price": 281,
    "stock": 15,
    "tags": "running, cardio, home gym, exercise"
  },
  {
    "id": 526,
    "name": "Bath Towel Set",
    "price": 363,
    "stock": 5,
    "tags": "bathroom, soft, absorbent, luxury"
  },
  {
    "id": 527,
    "name": "Sticky Notes",
    "price": 176,
    "stock": 5,
    "tags": "reminders, planning, organization, notes"
  },
  {
    "id": 528,
    "name": "Yoga Mat Gray",
    "price": 90,
    "stock": 12,
    "tags": "exercise, home gym, fitness, stretching"
  },
  {
    "id": 529,
    "name": "LED Desk Lamp",
    "price": 68,
    "stock": 9,
    "tags": "study, light, room, work"
  },
  {
    "id": 530,
    "name": "Noise Cancelling Earbuds",
    "price": 348,
    "stock": 20,
    "tags": "travel, music, focus, work"
  },
  {
    "id": 531,
    "name": "Advanced Ergonomic Mouse Pad",
    "price": 383,
    "stock": 19,
    "tags": "wrist support, comfort, desk, gaming"
  },
  {
    "id": 532,
    "name": "Deluxe USB-C Fast Charger Max",
    "price": 422,
    "stock": 7,
    "tags": "phone, charging, tech, portable"
  },
  {
    "id": 533,
    "name": "Elite Workout Gloves",
    "price": 222,
    "stock": 19,
    "tags": "grip, protection, lifting, gym"
  },
  {
    "id": 534,
    "name": "Whiteboard 3.0",
    "price": 367,
    "stock": 18,
    "tags": "planning, brainstorming, office, notes"
  },
  {
    "id": 535,
    "name": "Throw Pillow Set",
    "price": 89,
    "stock": 5,
    "tags": "comfort, decor, couch, style"
  },
  {
    "id": 536,
    "name": "Plant for Desk",
    "price": 77,
    "stock": 19,
    "tags": "decor, air quality, office, nature"
  },
  {
    "id": 537,
    "name": "Yoga Block Set",
    "price": 210,
    "stock": 5,
    "tags": "flexibility, yoga, support, stretching"
  },
  {
    "id": 538,
    "name": "Desk Organizer",
    "price": 375,
    "stock": 20,
    "tags": "productivity, storage, tidy, workspace"
  },
  {
    "id": 539,
    "name": "Stainless Steel Water Bottle",
    "price": 56,
    "stock": 4,
    "tags": "hydration, eco-friendly, outdoor, sports"
  },
  {
    "id": 540,
    "name": "Deluxe Water Bottle with Time Marker",
    "price": 492,
    "stock": 13,
    "tags": "hydration, fitness, tracking, health"
  },
  {
    "id": 541,
    "name": "Ultra Monitor Arm",
    "price": 261,
    "stock": 15,
    "tags": "desk, ergonomic, adjustable, space saving"
  },
  {
    "id": 542,
    "name": "USB Microphone",
    "price": 473,
    "stock": 5,
    "tags": "streaming, podcast, audio, recording"
  },
  {
    "id": 543,
    "name": "Exercise Ball",
    "price": 497,
    "stock": 2,
    "tags": "core, balance, home gym, workout"
  },
  {
    "id": 544,
    "name": "Premium Wireless Bluetooth Headphones",
    "price": 588,
    "stock": 7,
    "tags": "music, audio, wireless, travel"
  },
  {
    "id": 545,
    "name": "Whiteboard",
    "price": 688,
    "stock": 8,
    "tags": "planning, brainstorming, office, notes"
  },
  {
    "id": 546,
    "name": "Phone Case Green",
    "price": 147,
    "stock": 11,
    "tags": "protection, style, drop, phone"
  },
  {
    "id": 547,
    "name": "Laptop Cooling Pad",
    "price": 235,
    "stock": 2,
    "tags": "gaming, work, temperature, performance"
  },
  {
    "id": 548,
    "name": "Premium Shower Curtain",
    "price": 387,
    "stock": 8,
    "tags": "bathroom, decor, waterproof, style"
  },
  {
    "id": 549,
    "name": "Elite Smart Thermostat Black",
    "price": 312,
    "stock": 8,
    "tags": "energy, temperature, home automation, savings"
  },
  {
    "id": 550,
    "name": "Essential Blender",
    "price": 269,
    "stock": 0,
    "tags": "smoothies, kitchen, healthy, breakfast"
  },
  {
    "id": 551,
    "name": "Wireless Keyboard Mouse Combo",
    "price": 506,
    "stock": 8,
    "tags": "work, desk, wireless, ergonomic"
  },
  {
    "id": 552,
    "name": "Compact Dumbbells",
    "price": 365,
    "stock": 6,
    "tags": "strength, home gym, weights, muscle"
  },
  {
    "id": 553,
    "name": "Jump Rope 3.0",
    "price": 448,
    "stock": 1,
    "tags": "cardio, workout, portable, fat burning"
  },
  {
    "id": 554,
    "name": "Robot Vacuum 2.0",
    "price": 452,
    "stock": 0,
    "tags": "automated, cleaning, smart home, convenient"
  },
  {
    "id": 555,
    "name": "Monitor Arm",
    "price": 421,
    "stock": 19,
    "tags": "desk, ergonomic, adjustable, space saving"
  },
  {
    "id": 556,
    "name": "Smart Thermostat",
    "price": 599,
    "stock": 0,
    "tags": "energy, temperature, home automation, savings"
  },
  {
    "id": 557,
    "name": "Air Fryer",
    "price": 37,
    "stock": 13,
    "tags": "cooking, healthy, kitchen, crispy"
  },
  {
    "id": 558,
    "name": "Smart Plant for Desk",
    "price": 246,
    "stock": 2,
    "tags": "decor, air quality, office, nature"
  },
  {
    "id": 559,
    "name": "Essential Smart Watch Pro",
    "price": 676,
    "stock": 20,
    "tags": "fitness, health, notifications, wearable"
  },
  {
    "id": 560,
    "name": "Ergonomic Mouse Pad Pro",
    "price": 190,
    "stock": 16,
    "tags": "wrist support, comfort, desk, gaming"
  },
  {
    "id": 561,
    "name": "Resistance Bands 2.0",
    "price": 163,
    "stock": 17,
    "tags": "workout, strength, portable, exercise"
  },
  {
    "id": 562,
    "name": "Laptop Cooling Pad",
    "price": 127,
    "stock": 9,
    "tags": "gaming, work, temperature, performance"
  },
  {
    "id": 563,
    "name": "Planner",
    "price": 518,
    "stock": 10,
    "tags": "productivity, planning, goals, organization"
  },
  {
    "id": 564,
    "name": "Thermal Insulated Flask",
    "price": 125,
    "stock": 11,
    "tags": "hiking, cold, winter, outdoor"
  },
  {
    "id": 565,
    "name": "Throw Pillow Set",
    "price": 251,
    "stock": 6,
    "tags": "comfort, decor, couch, style"
  },
  {
    "id": 566,
    "name": "Massage Gun",
    "price": 64,
    "stock": 1,
    "tags": "recovery, muscle, relaxation, soreness"
  },
  {
    "id": 567,
    "name": "Compact Foam Roller Max",
    "price": 479,
    "stock": 10,
    "tags": "recovery, massage, flexibility, muscle"
  },
  {
    "id": 568,
    "name": "Ultra Balance Board",
    "price": 398,
    "stock": 15,
    "tags": "stability, core, workout, training"
  },
  {
    "id": 569,
    "name": "Premium Pen Holder",
    "price": 44,
    "stock": 19,
    "tags": "desk, organization, storage, supplies"
  },
  {
    "id": 570,
    "name": "Vacuum Cleaner",
    "price": 129,
    "stock": 3,
    "tags": "cleaning, home, floors, maintenance"
  },
  {
    "id": 571,
    "name": "Pro Ankle Weights",
    "price": 375,
    "stock": 18,
    "tags": "cardio, strength, workout, resistance"
  },
  {
    "id": 572,
    "name": "Plant for Desk",
    "price": 370,
    "stock": 7,
    "tags": "decor, air quality, office, nature"
  },
  {
    "id": 573,
    "name": "Compact Phone Case",
    "price": 193,
    "stock": 6,
    "tags": "protection, style, drop, phone"
  },
  {
    "id": 574,
    "name": "Classic Humidifier",
    "price": 320,
    "stock": 10,
    "tags": "air, health, sleep, dry skin"
  },
  {
    "id": 575,
    "name": "Stainless Steel Water Bottle Rose Gold",
    "price": 582,
    "stock": 9,
    "tags": "hydration, eco-friendly, outdoor, sports"
  },
  {
    "id": 576,
    "name": "Advanced Standing Desk",
    "price": 190,
    "stock": 1,
    "tags": "health, work, adjustable, ergonomic"
  },
  {
    "id": 577,
    "name": "Balance Board",
    "price": 274,
    "stock": 11,
    "tags": "stability, core, workout, training"
  },
  {
    "id": 578,
    "name": "Premium Protein Shaker Bottle Pro",
    "price": 47,
    "stock": 3,
    "tags": "nutrition, gym, protein, fitness"
  },
  {
    "id": 579,
    "name": "Classic Bookshelf Blue",
    "price": 635,
    "stock": 4,
    "tags": "storage, organization, books, display"
  },
  {
    "id": 580,
    "name": "Planner",
    "price": 259,
    "stock": 6,
    "tags": "productivity, planning, goals, organization"
  },
  {
    "id": 581,
    "name": "Pro Fitness Tracker",
    "price": 668,
    "stock": 2,
    "tags": "health, steps, exercise, monitoring"
  },
  {
    "id": 582,
    "name": "Pro Balance Board",
    "price": 332,
    "stock": 6,
    "tags": "stability, core, workout, training"
  },
  {
    "id": 583,
    "name": "Deluxe Resistance Bands",
    "price": 82,
    "stock": 18,
    "tags": "workout, strength, portable, exercise"
  },
  {
    "id": 584,
    "name": "Ergonomic Office Chair Max",
    "price": 143,
    "stock": 9,
    "tags": "work, back pain, desk, comfort"
  },
  {
    "id": 585,
    "name": "Elite Sticky Notes Silver",
    "price": 466,
    "stock": 8,
    "tags": "reminders, planning, organization, notes"
  },
  {
    "id": 586,
    "name": "Portable Power Bank Black",
    "price": 23,
    "stock": 6,
    "tags": "travel, phone, battery, tech"
  },
  {
    "id": 587,
    "name": "Monitor Arm",
    "price": 391,
    "stock": 0,
    "tags": "desk, ergonomic, adjustable, space saving"
  },
  {
    "id": 588,
    "name": "Smart Wireless Earbuds White",
    "price": 113,
    "stock": 3,
    "tags": "music, running, commute, workout"
  },
  {
    "id": 589,
    "name": "Advanced Wireless Gaming Mouse",
    "price": 63,
    "stock": 4,
    "tags": "gaming, pc, precision, setup"
  },
  {
    "id": 590,
    "name": "Stapler 2.0",
    "price": 308,
    "stock": 15,
    "tags": "office supplies, documents, desk, organization"
  },
  {
    "id": 591,
    "name": "Filing Cabinet",
    "price": 260,
    "stock": 8,
    "tags": "storage, organization, office, documents"
  },
  {
    "id": 592,
    "name": "Advanced Jump Rope 2.0",
    "price": 66,
    "stock": 17,
    "tags": "cardio, workout, portable, fat burning"
  },
  {
    "id": 593,
    "name": "Blender Silver",
    "price": 380,
    "stock": 20,
    "tags": "smoothies, kitchen, healthy, breakfast"
  },
  {
    "id": 594,
    "name": "Yoga Block Set 3.0",
    "price": 175,
    "stock": 17,
    "tags": "flexibility, yoga, support, stretching"
  },
  {
    "id": 595,
    "name": "Air Purifier",
    "price": 235,
    "stock": 10,
    "tags": "allergies, clean air, health, home"
  },
  {
    "id": 596,
    "name": "Smart Watch",
    "price": 543,
    "stock": 3,
    "tags": "fitness, health, notifications, wearable"
  },
  {
    "id": 597,
    "name": "Ultra Yoga Mat Rose Gold",
    "price": 72,
    "stock": 9,
    "tags": "exercise, home gym, fitness, stretching"
  },
  {
    "id": 598,
    "name": "Classic Ankle Weights",
    "price": 458,
    "stock": 0,
    "tags": "cardio, strength, workout, resistance"
  },
  {
    "id": 599,
    "name": "Compact Foam Roller Silver Pro",
    "price": 422,
    "stock": 17,
    "tags": "recovery, massage, flexibility, muscle"
  },
  {
    "id": 600,
    "name": "Elite Stapler",
    "price": 425,
    "stock": 15,
    "tags": "office supplies, documents, desk, organization"
  },
  {
    "id": 601,
    "name": "Protein Shaker Bottle",
    "price": 443,
    "stock": 17,
    "tags": "nutrition, gym, protein, fitness"
  },
  {
    "id": 602,
    "name": "Phone Case",
    "price": 222,
    "stock": 18,
    "tags": "protection, style, drop, phone"
  },
  {
    "id": 603,
    "name": "Advanced Whiteboard",
    "price": 628,
    "stock": 17,
    "tags": "planning, brainstorming, office, notes"
  },
  {
    "id": 604,
    "name": "Pro Wireless Bluetooth Headphones",
    "price": 543,
    "stock": 14,
    "tags": "music, audio, wireless, travel"
  },
  {
    "id": 605,
    "name": "Advanced Phone Stand",
    "price": 788,
    "stock": 4,
    "tags": "desk, phone, video, hands-free"
  },
  {
    "id": 606,
    "name": "Dumbbells",
    "price": 99,
    "stock": 12,
    "tags": "strength, home gym, weights, muscle"
  },
  {
    "id": 607,
    "name": "Bluetooth Speaker",
    "price": 543,
    "stock": 20,
    "tags": "music, outdoor, party, portable"
  },
  {
    "id": 608,
    "name": "Premium USB Microphone",
    "price": 414,
    "stock": 17,
    "tags": "streaming, podcast, audio, recording"
  },
  {
    "id": 609,
    "name": "Portable Power Bank 3.0",
    "price": 279,
    "stock": 5,
    "tags": "travel, phone, battery, tech"
  },
  {
    "id": 610,
    "name": "Yoga Block Set",
    "price": 133,
    "stock": 6,
    "tags": "flexibility, yoga, support, stretching"
  },
  {
    "id": 611,
    "name": "Desk Mat",
    "price": 392,
    "stock": 8,
    "tags": "mouse, keyboard, desk, protection"
  },
  {
    "id": 612,
    "name": "Smart Thermostat",
    "price": 225,
    "stock": 5,
    "tags": "energy, temperature, home automation, savings"
  },
  {
    "id": 613,
    "name": "Paper Shredder",
    "price": 476,
    "stock": 16,
    "tags": "security, privacy, documents, office"
  },
  {
    "id": 614,
    "name": "Essential Bluetooth Speaker",
    "price": 646,
    "stock": 10,
    "tags": "music, outdoor, party, portable"
  },
  {
    "id": 615,
    "name": "Shower Curtain",
    "price": 354,
    "stock": 14,
    "tags": "bathroom, decor, waterproof, style"
  },
  {
    "id": 616,
    "name": "Pro Treadmill White",
    "price": 178,
    "stock": 19,
    "tags": "running, cardio, home gym, exercise"
  },
  {
    "id": 617,
    "name": "4K Webcam",
    "price": 35,
    "stock": 18,
    "tags": "streaming, video, work, meetings"
  },
  {
    "id": 618,
    "name": "Elite Whiteboard",
    "price": 252,
    "stock": 4,
    "tags": "planning, brainstorming, office, notes"
  },
  {
    "id": 619,
    "name": "Smart Thermostat",
    "price": 207,
    "stock": 17,
    "tags": "energy, temperature, home automation, savings"
  },
  {
    "id": 620,
    "name": "Bed Sheet Set",
    "price": 200,
    "stock": 8,
    "tags": "bedroom, comfort, sleep, cotton"
  },
  {
    "id": 621,
    "name": "Water Bottle with Time Marker",
    "price": 458,
    "stock": 3,
    "tags": "hydration, fitness, tracking, health"
  },
  {
    "id": 622,
    "name": "Smart Standing Desk",
    "price": 248,
    "stock": 20,
    "tags": "health, work, adjustable, ergonomic"
  },
  {
    "id": 623,
    "name": "4K Webcam",
    "price": 688,
    "stock": 15,
    "tags": "streaming, video, work, meetings"
  },
  {
    "id": 624,
    "name": "Advanced Blender",
    "price": 132,
    "stock": 1,
    "tags": "smoothies, kitchen, healthy, breakfast"
  },
  {
    "id": 625,
    "name": "Deluxe Electric Kettle Silver",
    "price": 478,
    "stock": 13,
    "tags": "tea, kitchen, fast, hot water"
  },
  {
    "id": 626,
    "name": "Water Bottle with Time Marker",
    "price": 192,
    "stock": 9,
    "tags": "hydration, fitness, tracking, health"
  },
  {
    "id": 627,
    "name": "Wireless Earbuds",
    "price": 465,
    "stock": 16,
    "tags": "music, running, commute, workout"
  },
  {
    "id": 628,
    "name": "Smart Air Purifier",
    "price": 203,
    "stock": 0,
    "tags": "allergies, clean air, health, home"
  },
  {
    "id": 629,
    "name": "Monitor Arm",
    "price": 61,
    "stock": 1,
    "tags": "desk, ergonomic, adjustable, space saving"
  },
  {
    "id": 630,
    "name": "Ab Roller",
    "price": 116,
    "stock": 8,
    "tags": "core, abs, workout, strength"
  },
  {
    "id": 631,
    "name": "Elite Paper Shredder",
    "price": 676,
    "stock": 14,
    "tags": "security, privacy, documents, office"
  },
  {
    "id": 632,
    "name": "Monitor Arm",
    "price": 52,
    "stock": 13,
    "tags": "desk, ergonomic, adjustable, space saving"
  },
  {
    "id": 633,
    "name": "Humidifier",
    "price": 108,
    "stock": 6,
    "tags": "air, health, sleep, dry skin"
  },
  {
    "id": 634,
    "name": "Advanced Laptop Stand",
    "price": 365,
    "stock": 8,
    "tags": "ergonomic, work, posture, desk"
  },
  {
    "id": 635,
    "name": "Compact Weighted Blanket Plus",
    "price": 318,
    "stock": 17,
    "tags": "sleep, anxiety, comfort, relaxation"
  },
  {
    "id": 636,
    "name": "Advanced Jump Rope Red",
    "price": 21,
    "stock": 0,
    "tags": "cardio, workout, portable, fat burning"
  },
  {
    "id": 637,
    "name": "Deluxe Monitor Arm Pro",
    "price": 682,
    "stock": 5,
    "tags": "desk, ergonomic, adjustable, space saving"
  },
  {
    "id": 638,
    "name": "Adjustable Kettlebell",
    "price": 498,
    "stock": 10,
    "tags": "strength, workout, versatile, training"
  },
  {
    "id": 639,
    "name": "Elite Exercise Bike",
    "price": 484,
    "stock": 5,
    "tags": "cardio, home gym, cycling, fitness"
  },
  {
    "id": 640,
    "name": "Premium Wireless Gaming Mouse Blue",
    "price": 642,
    "stock": 15,
    "tags": "gaming, pc, precision, setup"
  },
  {
    "id": 641,
    "name": "Deluxe Bluetooth Speaker Rose Gold",
    "price": 23,
    "stock": 10,
    "tags": "music, outdoor, party, portable"
  },
  {
    "id": 642,
    "name": "Fitness Tracker",
    "price": 364,
    "stock": 17,
    "tags": "health, steps, exercise, monitoring"
  },
  {
    "id": 643,
    "name": "Smart Weighted Blanket 2.0",
    "price": 219,
    "stock": 13,
    "tags": "sleep, anxiety, comfort, relaxation"
  },
  {
    "id": 644,
    "name": "Noise Cancelling Earbuds Red",
    "price": 540,
    "stock": 11,
    "tags": "travel, music, focus, work"
  },
  {
    "id": 645,
    "name": "Bookshelf",
    "price": 396,
    "stock": 12,
    "tags": "storage, organization, books, display"
  },
  {
    "id": 646,
    "name": "Wireless Keyboard Mouse Combo Blue",
    "price": 642,
    "stock": 14,
    "tags": "work, desk, wireless, ergonomic"
  },
  {
    "id": 647,
    "name": "Smart Wireless Keyboard Mouse Combo",
    "price": 55,
    "stock": 7,
    "tags": "work, desk, wireless, ergonomic"
  },
  {
    "id": 648,
    "name": "Compact Balance Board",
    "price": 196,
    "stock": 6,
    "tags": "stability, core, workout, training"
  },
  {
    "id": 649,
    "name": "Compact Bath Towel Set Pro",
    "price": 400,
    "stock": 10,
    "tags": "bathroom, soft, absorbent, luxury"
  },
  {
    "id": 650,
    "name": "Laptop Stand Plus",
    "price": 47,
    "stock": 11,
    "tags": "ergonomic, work, posture, desk"
  },
  {
    "id": 651,
    "name": "Ankle Weights",
    "price": 361,
    "stock": 18,
    "tags": "cardio, strength, workout, resistance"
  },
  {
    "id": 652,
    "name": "Cutting Board Pro",
    "price": 280,
    "stock": 17,
    "tags": "kitchen, cooking, food prep, durable"
  },
  {
    "id": 653,
    "name": "Deluxe Laptop Stand",
    "price": 248,
    "stock": 20,
    "tags": "ergonomic, work, posture, desk"
  },
  {
    "id": 654,
    "name": "Shower Curtain",
    "price": 499,
    "stock": 8,
    "tags": "bathroom, decor, waterproof, style"
  },
  {
    "id": 655,
    "name": "Wireless Keyboard Mouse Combo",
    "price": 142,
    "stock": 13,
    "tags": "work, desk, wireless, ergonomic"
  },
  {
    "id": 656,
    "name": "Blender",
    "price": 532,
    "stock": 8,
    "tags": "smoothies, kitchen, healthy, breakfast"
  },
  {
    "id": 657,
    "name": "Exercise Bike",
    "price": 227,
    "stock": 3,
    "tags": "cardio, home gym, cycling, fitness"
  },
  {
    "id": 658,
    "name": "Kitchen Knife Set",
    "price": 355,
    "stock": 20,
    "tags": "cooking, sharp, chef, utensils"
  },
  {
    "id": 659,
    "name": "Elite Smart Thermostat",
    "price": 208,
    "stock": 5,
    "tags": "energy, temperature, home automation, savings"
  },
  {
    "id": 660,
    "name": "Humidifier",
    "price": 355,
    "stock": 13,
    "tags": "air, health, sleep, dry skin"
  },
  {
    "id": 661,
    "name": "Yoga Mat",
    "price": 118,
    "stock": 11,
    "tags": "exercise, home gym, fitness, stretching"
  },
  {
    "id": 662,
    "name": "Protein Shaker Bottle",
    "price": 38,
    "stock": 17,
    "tags": "nutrition, gym, protein, fitness"
  },
  {
    "id": 663,
    "name": "Essential Ergonomic Mouse Pad",
    "price": 209,
    "stock": 6,
    "tags": "wrist support, comfort, desk, gaming"
  },
  {
    "id": 664,
    "name": "Cutting Board",
    "price": 84,
    "stock": 14,
    "tags": "kitchen, cooking, food prep, durable"
  },
  {
    "id": 665,
    "name": "Cutting Board Black",
    "price": 469,
    "stock": 6,
    "tags": "kitchen, cooking, food prep, durable"
  },
  {
    "id": 666,
    "name": "Laptop Cooling Pad",
    "price": 607,
    "stock": 6,
    "tags": "gaming, work, temperature, performance"
  },
  {
    "id": 667,
    "name": "Classic Gym Bag Silver",
    "price": 65,
    "stock": 20,
    "tags": "storage, travel, workout, organization"
  },
  {
    "id": 668,
    "name": "Deluxe Kitchen Knife Set",
    "price": 299,
    "stock": 20,
    "tags": "cooking, sharp, chef, utensils"
  },
  {
    "id": 669,
    "name": "Bed Sheet Set",
    "price": 364,
    "stock": 0,
    "tags": "bedroom, comfort, sleep, cotton"
  },
  {
    "id": 670,
    "name": "Foam Roller",
    "price": 217,
    "stock": 2,
    "tags": "recovery, massage, flexibility, muscle"
  },
  {
    "id": 671,
    "name": "Deluxe Vacuum Cleaner",
    "price": 311,
    "stock": 3,
    "tags": "cleaning, home, floors, maintenance"
  },
  {
    "id": 672,
    "name": "Resistance Bands",
    "price": 481,
    "stock": 16,
    "tags": "workout, strength, portable, exercise"
  },
  {
    "id": 673,
    "name": "Exercise Ball",
    "price": 390,
    "stock": 16,
    "tags": "core, balance, home gym, workout"
  },
  {
    "id": 674,
    "name": "Advanced Ankle Weights",
    "price": 432,
    "stock": 9,
    "tags": "cardio, strength, workout, resistance"
  },
  {
    "id": 675,
    "name": "Ultra Bath Towel Set",
    "price": 524,
    "stock": 0,
    "tags": "bathroom, soft, absorbent, luxury"
  },
  {
    "id": 676,
    "name": "Balance Board",
    "price": 169,
    "stock": 5,
    "tags": "stability, core, workout, training"
  },
  {
    "id": 677,
    "name": "Ultra Planner Silver",
    "price": 88,
    "stock": 17,
    "tags": "productivity, planning, goals, organization"
  },
  {
    "id": 678,
    "name": "Ab Roller Rose Gold",
    "price": 425,
    "stock": 8,
    "tags": "core, abs, workout, strength"
  },
  {
    "id": 679,
    "name": "Electric Kettle",
    "price": 213,
    "stock": 14,
    "tags": "tea, kitchen, fast, hot water"
  },
  {
    "id": 680,
    "name": "Screen Protector Blue Max",
    "price": 285,
    "stock": 3,
    "tags": "phone, protection, glass, screen"
  },
  {
    "id": 681,
    "name": "Essential Security Camera Rose Gold Pro",
    "price": 406,
    "stock": 4,
    "tags": "safety, monitoring, home, surveillance"
  },
  {
    "id": 682,
    "name": "Standing Desk Pro",
    "price": 99,
    "stock": 0,
    "tags": "health, work, adjustable, ergonomic"
  },
  {
    "id": 683,
    "name": "Ultra Desk Organizer 2.0",
    "price": 190,
    "stock": 9,
    "tags": "productivity, storage, tidy, workspace"
  },
  {
    "id": 684,
    "name": "Compact Coffee Maker",
    "price": 131,
    "stock": 9,
    "tags": "morning, kitchen, caffeine, brewing"
  },
  {
    "id": 685,
    "name": "Deluxe Desk Organizer Rose Gold",
    "price": 111,
    "stock": 15,
    "tags": "productivity, storage, tidy, workspace"
  },
  {
    "id": 686,
    "name": "Classic Paper Shredder",
    "price": 297,
    "stock": 0,
    "tags": "security, privacy, documents, office"
  },
  {
    "id": 687,
    "name": "Pen Holder",
    "price": 248,
    "stock": 0,
    "tags": "desk, organization, storage, supplies"
  },
  {
    "id": 688,
    "name": "Humidifier",
    "price": 56,
    "stock": 7,
    "tags": "air, health, sleep, dry skin"
  },
  {
    "id": 689,
    "name": "Vacuum Cleaner",
    "price": 271,
    "stock": 9,
    "tags": "cleaning, home, floors, maintenance"
  },
  {
    "id": 690,
    "name": "Adjustable Kettlebell",
    "price": 377,
    "stock": 1,
    "tags": "strength, workout, versatile, training"
  },
  {
    "id": 691,
    "name": "Smart Thermostat",
    "price": 224,
    "stock": 9,
    "tags": "energy, temperature, home automation, savings"
  },
  {
    "id": 692,
    "name": "Compact Plant for Desk",
    "price": 345,
    "stock": 3,
    "tags": "decor, air quality, office, nature"
  },
  {
    "id": 693,
    "name": "Bath Towel Set",
    "price": 153,
    "stock": 11,
    "tags": "bathroom, soft, absorbent, luxury"
  },
  {
    "id": 694,
    "name": "Advanced Planner Max",
    "price": 57,
    "stock": 9,
    "tags": "productivity, planning, goals, organization"
  },
  {
    "id": 695,
    "name": "Compact Screen Protector",
    "price": 224,
    "stock": 11,
    "tags": "phone, protection, glass, screen"
  },
  {
    "id": 696,
    "name": "Pen Holder Green",
    "price": 535,
    "stock": 6,
    "tags": "desk, organization, storage, supplies"
  },
  {
    "id": 697,
    "name": "Elite Wireless Charger Pad Red",
    "price": 451,
    "stock": 18,
    "tags": "phone, charging, convenient, desk"
  },
  {
    "id": 698,
    "name": "Premium Ergonomic Mouse Pad",
    "price": 570,
    "stock": 15,
    "tags": "wrist support, comfort, desk, gaming"
  },
  {
    "id": 699,
    "name": "Smart Fitness Tracker Red",
    "price": 429,
    "stock": 4,
    "tags": "health, steps, exercise, monitoring"
  },
  {
    "id": 700,
    "name": "Smart Phone Case",
    "price": 369,
    "stock": 19,
    "tags": "protection, style, drop, phone"
  },
  {
    "id": 701,
    "name": "Ergonomic Mouse Pad Gray",
    "price": 484,
    "stock": 12,
    "tags": "wrist support, comfort, desk, gaming"
  },
  {
    "id": 702,
    "name": "Pen Holder Red",
    "price": 423,
    "stock": 9,
    "tags": "desk, organization, storage, supplies"
  },
  {
    "id": 703,
    "name": "Exercise Ball Silver",
    "price": 82,
    "stock": 3,
    "tags": "core, balance, home gym, workout"
  },
  {
    "id": 704,
    "name": "Classic Wireless Gaming Mouse",
    "price": 43,
    "stock": 20,
    "tags": "gaming, pc, precision, setup"
  },
  {
    "id": 705,
    "name": "Deluxe Ergonomic Office Chair",
    "price": 462,
    "stock": 15,
    "tags": "work, back pain, desk, comfort"
  },
  {
    "id": 706,
    "name": "Wireless Bluetooth Headphones",
    "price": 246,
    "stock": 7,
    "tags": "music, audio, wireless, travel"
  },
  {
    "id": 707,
    "name": "Ultra Exercise Bike Max",
    "price": 377,
    "stock": 2,
    "tags": "cardio, home gym, cycling, fitness"
  },
  {
    "id": 708,
    "name": "LED Desk Lamp",
    "price": 255,
    "stock": 4,
    "tags": "study, light, room, work"
  },
  {
    "id": 709,
    "name": "Coffee Maker",
    "price": 291,
    "stock": 1,
    "tags": "morning, kitchen, caffeine, brewing"
  },
  {
    "id": 710,
    "name": "Noise Cancelling Earbuds Pro",
    "price": 345,
    "stock": 9,
    "tags": "travel, music, focus, work"
  },
  {
    "id": 711,
    "name": "Wireless Earbuds 3.0",
    "price": 133,
    "stock": 1,
    "tags": "music, running, commute, workout"
  },
  {
    "id": 712,
    "name": "Portable Power Bank",
    "price": 176,
    "stock": 6,
    "tags": "travel, phone, battery, tech"
  },
  {
    "id": 713,
    "name": "Weighted Blanket",
    "price": 73,
    "stock": 9,
    "tags": "sleep, anxiety, comfort, relaxation"
  },
  {
    "id": 714,
    "name": "Deluxe Smart Thermostat",
    "price": 534,
    "stock": 1,
    "tags": "energy, temperature, home automation, savings"
  },
  {
    "id": 715,
    "name": "Screen Protector",
    "price": 348,
    "stock": 2,
    "tags": "phone, protection, glass, screen"
  },
  {
    "id": 716,
    "name": "Vacuum Cleaner",
    "price": 455,
    "stock": 0,
    "tags": "cleaning, home, floors, maintenance"
  },
  {
    "id": 717,
    "name": "Elite Stainless Steel Water Bottle",
    "price": 134,
    "stock": 18,
    "tags": "hydration, eco-friendly, outdoor, sports"
  },
  {
    "id": 718,
    "name": "Elite Wireless Gaming Mouse Silver",
    "price": 723,
    "stock": 13,
    "tags": "gaming, pc, precision, setup"
  },
  {
    "id": 719,
    "name": "Deluxe Air Fryer",
    "price": 464,
    "stock": 17,
    "tags": "cooking, healthy, kitchen, crispy"
  },
  {
    "id": 720,
    "name": "Phone Stand",
    "price": 83,
    "stock": 19,
    "tags": "desk, phone, video, hands-free"
  },
  {
    "id": 721,
    "name": "Essential Mechanical Gaming Keyboard Gray",
    "price": 667,
    "stock": 1,
    "tags": "gaming, typing, clicky, setup"
  },
  {
    "id": 722,
    "name": "Noise Cancelling Earbuds",
    "price": 279,
    "stock": 10,
    "tags": "travel, music, focus, work"
  },
  {
    "id": 723,
    "name": "Advanced Portable Power Bank",
    "price": 346,
    "stock": 16,
    "tags": "travel, phone, battery, tech"
  },
  {
    "id": 724,
    "name": "Balance Board Silver",
    "price": 81,
    "stock": 20,
    "tags": "stability, core, workout, training"
  },
  {
    "id": 725,
    "name": "Planner 2.0",
    "price": 523,
    "stock": 0,
    "tags": "productivity, planning, goals, organization"
  },
  {
    "id": 726,
    "name": "Dumbbells",
    "price": 247,
    "stock": 0,
    "tags": "strength, home gym, weights, muscle"
  },
  {
    "id": 727,
    "name": "Stainless Steel Water Bottle White",
    "price": 378,
    "stock": 7,
    "tags": "hydration, eco-friendly, outdoor, sports"
  },
  {
    "id": 728,
    "name": "Bluetooth Speaker",
    "price": 671,
    "stock": 4,
    "tags": "music, outdoor, party, portable"
  },
  {
    "id": 729,
    "name": "Yoga Block Set",
    "price": 107,
    "stock": 0,
    "tags": "flexibility, yoga, support, stretching"
  },
  {
    "id": 730,
    "name": "Classic Blue Light Glasses Black",
    "price": 358,
    "stock": 20,
    "tags": "coding, eyes, screen, health"
  },
  {
    "id": 731,
    "name": "Smart Kitchen Knife Set Silver",
    "price": 226,
    "stock": 20,
    "tags": "cooking, sharp, chef, utensils"
  },
  {
    "id": 732,
    "name": "Ultra Yoga Block Set",
    "price": 488,
    "stock": 6,
    "tags": "flexibility, yoga, support, stretching"
  },
  {
    "id": 733,
    "name": "LED Monitor",
    "price": 382,
    "stock": 19,
    "tags": "gaming, work, display, screen"
  },
  {
    "id": 734,
    "name": "Deluxe Mechanical Gaming Keyboard",
    "price": 212,
    "stock": 4,
    "tags": "gaming, typing, clicky, setup"
  },
  {
    "id": 735,
    "name": "Compact Yoga Block Set Silver",
    "price": 36,
    "stock": 15,
    "tags": "flexibility, yoga, support, stretching"
  },
  {
    "id": 736,
    "name": "Throw Pillow Set",
    "price": 96,
    "stock": 11,
    "tags": "comfort, decor, couch, style"
  },
  {
    "id": 737,
    "name": "Classic Shower Curtain Plus",
    "price": 432,
    "stock": 2,
    "tags": "bathroom, decor, waterproof, style"
  },
  {
    "id": 738,
    "name": "Coffee Maker 3.0",
    "price": 326,
    "stock": 9,
    "tags": "morning, kitchen, caffeine, brewing"
  },
  {
    "id": 739,
    "name": "Essential Cable Management Box",
    "price": 302,
    "stock": 5,
    "tags": "organization, tidy, desk, wires"
  },
  {
    "id": 740,
    "name": "Coffee Maker",
    "price": 73,
    "stock": 0,
    "tags": "morning, kitchen, caffeine, brewing"
  },
  {
    "id": 741,
    "name": "Classic Desk Mat",
    "price": 303,
    "stock": 19,
    "tags": "mouse, keyboard, desk, protection"
  },
  {
    "id": 742,
    "name": "Workout Gloves",
    "price": 329,
    "stock": 14,
    "tags": "grip, protection, lifting, gym"
  },
  {
    "id": 743,
    "name": "Advanced Noise Cancelling Earbuds",
    "price": 130,
    "stock": 16,
    "tags": "travel, music, focus, work"
  },
  {
    "id": 744,
    "name": "Laptop Cooling Pad",
    "price": 772,
    "stock": 2,
    "tags": "gaming, work, temperature, performance"
  },
  {
    "id": 745,
    "name": "Pro Phone Case",
    "price": 230,
    "stock": 4,
    "tags": "protection, style, drop, phone"
  },
  {
    "id": 746,
    "name": "Deluxe Ergonomic Office Chair",
    "price": 260,
    "stock": 11,
    "tags": "work, back pain, desk, comfort"
  },
  {
    "id": 747,
    "name": "Wireless Earbuds Black",
    "price": 118,
    "stock": 8,
    "tags": "music, running, commute, workout"
  },
  {
    "id": 748,
    "name": "USB Microphone",
    "price": 204,
    "stock": 9,
    "tags": "streaming, podcast, audio, recording"
  },
  {
    "id": 749,
    "name": "Deluxe HDMI Cable",
    "price": 544,
    "stock": 6,
    "tags": "monitor, display, gaming, streaming"
  },
  {
    "id": 750,
    "name": "Classic Jump Rope",
    "price": 396,
    "stock": 16,
    "tags": "cardio, workout, portable, fat burning"
  },
  {
    "id": 751,
    "name": "Adjustable Kettlebell",
    "price": 426,
    "stock": 11,
    "tags": "strength, workout, versatile, training"
  },
  {
    "id": 752,
    "name": "Planner",
    "price": 138,
    "stock": 10,
    "tags": "productivity, planning, goals, organization"
  },
  {
    "id": 753,
    "name": "Pro Bath Towel Set",
    "price": 211,
    "stock": 20,
    "tags": "bathroom, soft, absorbent, luxury"
  },
  {
    "id": 754,
    "name": "Pro Bookshelf",
    "price": 445,
    "stock": 20,
    "tags": "storage, organization, books, display"
  },
  {
    "id": 755,
    "name": "Stapler",
    "price": 189,
    "stock": 5,
    "tags": "office supplies, documents, desk, organization"
  },
  {
    "id": 756,
    "name": "Planner",
    "price": 667,
    "stock": 20,
    "tags": "productivity, planning, goals, organization"
  },
  {
    "id": 757,
    "name": "Coffee Maker",
    "price": 511,
    "stock": 9,
    "tags": "morning, kitchen, caffeine, brewing"
  },
  {
    "id": 758,
    "name": "Essential Resistance Bands Pro",
    "price": 219,
    "stock": 15,
    "tags": "workout, strength, portable, exercise"
  },
  {
    "id": 759,
    "name": "Pro Robot Vacuum 2.0",
    "price": 43,
    "stock": 2,
    "tags": "automated, cleaning, smart home, convenient"
  },
  {
    "id": 760,
    "name": "Coffee Maker",
    "price": 501,
    "stock": 2,
    "tags": "morning, kitchen, caffeine, brewing"
  },
  {
    "id": 761,
    "name": "Plant for Desk",
    "price": 404,
    "stock": 7,
    "tags": "decor, air quality, office, nature"
  },
  {
    "id": 762,
    "name": "Wireless Charger Pad Gray",
    "price": 304,
    "stock": 6,
    "tags": "phone, charging, convenient, desk"
  },
  {
    "id": 763,
    "name": "Treadmill Green",
    "price": 77,
    "stock": 7,
    "tags": "running, cardio, home gym, exercise"
  },
  {
    "id": 764,
    "name": "Essential Whiteboard",
    "price": 264,
    "stock": 14,
    "tags": "planning, brainstorming, office, notes"
  },
  {
    "id": 765,
    "name": "Smart Light Bulb Rose Gold 2.0",
    "price": 372,
    "stock": 20,
    "tags": "home automation, lighting, energy, ambiance"
  },
  {
    "id": 766,
    "name": "Premium Jump Rope",
    "price": 309,
    "stock": 10,
    "tags": "cardio, workout, portable, fat burning"
  },
  {
    "id": 767,
    "name": "Security Camera",
    "price": 79,
    "stock": 20,
    "tags": "safety, monitoring, home, surveillance"
  },
  {
    "id": 768,
    "name": "Paper Shredder White",
    "price": 547,
    "stock": 1,
    "tags": "security, privacy, documents, office"
  },
  {
    "id": 769,
    "name": "Security Camera 3.0",
    "price": 414,
    "stock": 14,
    "tags": "safety, monitoring, home, surveillance"
  },
  {
    "id": 770,
    "name": "Security Camera",
    "price": 326,
    "stock": 10,
    "tags": "safety, monitoring, home, surveillance"
  },
  {
    "id": 771,
    "name": "Ergonomic Mouse Pad",
    "price": 279,
    "stock": 3,
    "tags": "wrist support, comfort, desk, gaming"
  },
  {
    "id": 772,
    "name": "Jump Rope",
    "price": 415,
    "stock": 6,
    "tags": "cardio, workout, portable, fat burning"
  },
  {
    "id": 773,
    "name": "LED Monitor",
    "price": 611,
    "stock": 3,
    "tags": "gaming, work, display, screen"
  },
  {
    "id": 774,
    "name": "Pro Plant for Desk",
    "price": 435,
    "stock": 5,
    "tags": "decor, air quality, office, nature"
  },
  {
    "id": 775,
    "name": "Cable Management Box",
    "price": 305,
    "stock": 15,
    "tags": "organization, tidy, desk, wires"
  },
  {
    "id": 776,
    "name": "Ergonomic Mouse Pad White Pro",
    "price": 656,
    "stock": 8,
    "tags": "wrist support, comfort, desk, gaming"
  },
  {
    "id": 777,
    "name": "Deluxe Weighted Blanket Red",
    "price": 567,
    "stock": 12,
    "tags": "sleep, anxiety, comfort, relaxation"
  },
  {
    "id": 778,
    "name": "Elite Portable Power Bank Blue",
    "price": 418,
    "stock": 5,
    "tags": "travel, phone, battery, tech"
  },
  {
    "id": 779,
    "name": "4K Webcam",
    "price": 415,
    "stock": 7,
    "tags": "streaming, video, work, meetings"
  },
  {
    "id": 780,
    "name": "Essential Security Camera",
    "price": 324,
    "stock": 7,
    "tags": "safety, monitoring, home, surveillance"
  },
  {
    "id": 781,
    "name": "Laptop Cooling Pad",
    "price": 600,
    "stock": 15,
    "tags": "gaming, work, temperature, performance"
  },
  {
    "id": 782,
    "name": "Pro Desk Mat Gray",
    "price": 536,
    "stock": 13,
    "tags": "mouse, keyboard, desk, protection"
  },
  {
    "id": 783,
    "name": "HDMI Cable",
    "price": 184,
    "stock": 9,
    "tags": "monitor, display, gaming, streaming"
  },
  {
    "id": 784,
    "name": "Sticky Notes",
    "price": 682,
    "stock": 10,
    "tags": "reminders, planning, organization, notes"
  },
  {
    "id": 785,
    "name": "Premium Balance Board White",
    "price": 322,
    "stock": 14,
    "tags": "stability, core, workout, training"
  },
  {
    "id": 786,
    "name": "Protein Shaker Bottle",
    "price": 351,
    "stock": 7,
    "tags": "nutrition, gym, protein, fitness"
  },
  {
    "id": 787,
    "name": "Advanced Workout Gloves Blue",
    "price": 108,
    "stock": 13,
    "tags": "grip, protection, lifting, gym"
  },
  {
    "id": 788,
    "name": "Compact Dumbbells",
    "price": 447,
    "stock": 17,
    "tags": "strength, home gym, weights, muscle"
  },
  {
    "id": 789,
    "name": "USB-C Fast Charger",
    "price": 542,
    "stock": 5,
    "tags": "phone, charging, tech, portable"
  },
  {
    "id": 790,
    "name": "Laptop Stand Red",
    "price": 216,
    "stock": 0,
    "tags": "ergonomic, work, posture, desk"
  },
  {
    "id": 791,
    "name": "Treadmill",
    "price": 456,
    "stock": 18,
    "tags": "running, cardio, home gym, exercise"
  },
  {
    "id": 792,
    "name": "Essential VR Headset Rose Gold",
    "price": 629,
    "stock": 19,
    "tags": "gaming, virtual reality, immersive, entertainment"
  },
  {
    "id": 793,
    "name": "Smart Thermostat Black 3.0",
    "price": 195,
    "stock": 20,
    "tags": "energy, temperature, home automation, savings"
  },
  {
    "id": 794,
    "name": "Pro Security Camera",
    "price": 78,
    "stock": 1,
    "tags": "safety, monitoring, home, surveillance"
  },
  {
    "id": 795,
    "name": "Stainless Steel Water Bottle",
    "price": 290,
    "stock": 6,
    "tags": "hydration, eco-friendly, outdoor, sports"
  },
  {
    "id": 796,
    "name": "Whiteboard Max",
    "price": 508,
    "stock": 16,
    "tags": "planning, brainstorming, office, notes"
  },
  {
    "id": 797,
    "name": "Smart Gym Bag Blue",
    "price": 55,
    "stock": 15,
    "tags": "storage, travel, workout, organization"
  },
  {
    "id": 798,
    "name": "Massage Gun",
    "price": 163,
    "stock": 1,
    "tags": "recovery, muscle, relaxation, soreness"
  },
  {
    "id": 799,
    "name": "Stainless Steel Water Bottle",
    "price": 96,
    "stock": 0,
    "tags": "hydration, eco-friendly, outdoor, sports"
  },
  {
    "id": 800,
    "name": "Compact Massage Gun",
    "price": 281,
    "stock": 2,
    "tags": "recovery, muscle, relaxation, soreness"
  },
  {
    "id": 801,
    "name": "Planner",
    "price": 74,
    "stock": 12,
    "tags": "productivity, planning, goals, organization"
  },
  {
    "id": 802,
    "name": "Elite Yoga Mat",
    "price": 170,
    "stock": 4,
    "tags": "exercise, home gym, fitness, stretching"
  },
  {
    "id": 803,
    "name": "Smart Laptop Cooling Pad",
    "price": 523,
    "stock": 4,
    "tags": "gaming, work, temperature, performance"
  },
  {
    "id": 804,
    "name": "Throw Pillow Set",
    "price": 166,
    "stock": 7,
    "tags": "comfort, decor, couch, style"
  },
  {
    "id": 805,
    "name": "Advanced Paper Shredder",
    "price": 142,
    "stock": 9,
    "tags": "security, privacy, documents, office"
  },
  {
    "id": 806,
    "name": "Electric Kettle",
    "price": 408,
    "stock": 5,
    "tags": "tea, kitchen, fast, hot water"
  },
  {
    "id": 807,
    "name": "Ultra Protein Shaker Bottle",
    "price": 202,
    "stock": 12,
    "tags": "nutrition, gym, protein, fitness"
  },
  {
    "id": 808,
    "name": "Portable Power Bank",
    "price": 445,
    "stock": 16,
    "tags": "travel, phone, battery, tech"
  },
  {
    "id": 809,
    "name": "Bluetooth Speaker",
    "price": 400,
    "stock": 18,
    "tags": "music, outdoor, party, portable"
  },
  {
    "id": 810,
    "name": "Foam Roller",
    "price": 102,
    "stock": 3,
    "tags": "recovery, massage, flexibility, muscle"
  },
  {
    "id": 811,
    "name": "Smart Weighted Blanket",
    "price": 241,
    "stock": 15,
    "tags": "sleep, anxiety, comfort, relaxation"
  },
  {
    "id": 812,
    "name": "Advanced Wireless Earbuds",
    "price": 462,
    "stock": 18,
    "tags": "music, running, commute, workout"
  },
  {
    "id": 813,
    "name": "Coffee Maker Black",
    "price": 573,
    "stock": 18,
    "tags": "morning, kitchen, caffeine, brewing"
  },
  {
    "id": 814,
    "name": "Humidifier",
    "price": 122,
    "stock": 10,
    "tags": "air, health, sleep, dry skin"
  },
  {
    "id": 815,
    "name": "Ultra Humidifier Pro",
    "price": 551,
    "stock": 1,
    "tags": "air, health, sleep, dry skin"
  },
  {
    "id": 816,
    "name": "Elite Wireless Charger Pad",
    "price": 305,
    "stock": 0,
    "tags": "phone, charging, convenient, desk"
  },
  {
    "id": 817,
    "name": "Essential Blender Pro",
    "price": 456,
    "stock": 12,
    "tags": "smoothies, kitchen, healthy, breakfast"
  },
  {
    "id": 818,
    "name": "USB Microphone Max",
    "price": 196,
    "stock": 15,
    "tags": "streaming, podcast, audio, recording"
  },
  {
    "id": 819,
    "name": "Compact Planner Pro",
    "price": 265,
    "stock": 17,
    "tags": "productivity, planning, goals, organization"
  },
  {
    "id": 820,
    "name": "Pull Up Bar",
    "price": 223,
    "stock": 10,
    "tags": "strength, home gym, upper body, workout"
  },
  {
    "id": 821,
    "name": "Kitchen Knife Set Blue",
    "price": 384,
    "stock": 6,
    "tags": "cooking, sharp, chef, utensils"
  },
  {
    "id": 822,
    "name": "Dumbbells",
    "price": 62,
    "stock": 14,
    "tags": "strength, home gym, weights, muscle"
  },
  {
    "id": 823,
    "name": "Advanced Shower Curtain",
    "price": 582,
    "stock": 11,
    "tags": "bathroom, decor, waterproof, style"
  },
  {
    "id": 824,
    "name": "Ab Roller",
    "price": 73,
    "stock": 0,
    "tags": "core, abs, workout, strength"
  },
  {
    "id": 825,
    "name": "Essential Plant for Desk White 2.0",
    "price": 57,
    "stock": 13,
    "tags": "decor, air quality, office, nature"
  },
  {
    "id": 826,
    "name": "Planner",
    "price": 541,
    "stock": 0,
    "tags": "productivity, planning, goals, organization"
  },
  {
    "id": 827,
    "name": "Deluxe Whiteboard",
    "price": 370,
    "stock": 3,
    "tags": "planning, brainstorming, office, notes"
  },
  {
    "id": 828,
    "name": "Wireless Bluetooth Headphones",
    "price": 659,
    "stock": 15,
    "tags": "music, audio, wireless, travel"
  },
  {
    "id": 829,
    "name": "Smart Yoga Mat",
    "price": 346,
    "stock": 8,
    "tags": "exercise, home gym, fitness, stretching"
  },
  {
    "id": 830,
    "name": "Treadmill",
    "price": 393,
    "stock": 9,
    "tags": "running, cardio, home gym, exercise"
  },
  {
    "id": 831,
    "name": "Classic Air Purifier",
    "price": 419,
    "stock": 4,
    "tags": "allergies, clean air, health, home"
  },
  {
    "id": 832,
    "name": "Bluetooth Speaker Plus",
    "price": 446,
    "stock": 15,
    "tags": "music, outdoor, party, portable"
  },
  {
    "id": 833,
    "name": "Vacuum Cleaner Green",
    "price": 455,
    "stock": 13,
    "tags": "cleaning, home, floors, maintenance"
  },
  {
    "id": 834,
    "name": "Screen Protector",
    "price": 320,
    "stock": 4,
    "tags": "phone, protection, glass, screen"
  },
  {
    "id": 835,
    "name": "Deluxe Laptop Cooling Pad",
    "price": 605,
    "stock": 5,
    "tags": "gaming, work, temperature, performance"
  },
  {
    "id": 836,
    "name": "Dumbbells",
    "price": 458,
    "stock": 0,
    "tags": "strength, home gym, weights, muscle"
  },
  {
    "id": 837,
    "name": "Wireless Gaming Mouse",
    "price": 334,
    "stock": 16,
    "tags": "gaming, pc, precision, setup"
  },
  {
    "id": 838,
    "name": "Balance Board",
    "price": 137,
    "stock": 9,
    "tags": "stability, core, workout, training"
  },
  {
    "id": 839,
    "name": "Smart Jump Rope Pro",
    "price": 275,
    "stock": 4,
    "tags": "cardio, workout, portable, fat burning"
  },
  {
    "id": 840,
    "name": "Exercise Bike",
    "price": 477,
    "stock": 20,
    "tags": "cardio, home gym, cycling, fitness"
  },
  {
    "id": 841,
    "name": "Resistance Bands Max",
    "price": 408,
    "stock": 12,
    "tags": "workout, strength, portable, exercise"
  },
  {
    "id": 842,
    "name": "Desk Mat",
    "price": 144,
    "stock": 7,
    "tags": "mouse, keyboard, desk, protection"
  },
  {
    "id": 843,
    "name": "Mechanical Gaming Keyboard Gray",
    "price": 633,
    "stock": 4,
    "tags": "gaming, typing, clicky, setup"
  },
  {
    "id": 844,
    "name": "Pro Sticky Notes",
    "price": 212,
    "stock": 14,
    "tags": "reminders, planning, organization, notes"
  },
  {
    "id": 845,
    "name": "Premium Gym Bag",
    "price": 327,
    "stock": 7,
    "tags": "storage, travel, workout, organization"
  },
  {
    "id": 846,
    "name": "Elite Stainless Steel Water Bottle Black",
    "price": 461,
    "stock": 3,
    "tags": "hydration, eco-friendly, outdoor, sports"
  },
  {
    "id": 847,
    "name": "Smart Desk Organizer",
    "price": 585,
    "stock": 8,
    "tags": "productivity, storage, tidy, workspace"
  },
  {
    "id": 848,
    "name": "Running Armband Blue",
    "price": 101,
    "stock": 10,
    "tags": "phone, jogging, music, hands-free"
  },
  {
    "id": 849,
    "name": "Wireless Gaming Mouse",
    "price": 642,
    "stock": 10,
    "tags": "gaming, pc, precision, setup"
  },
  {
    "id": 850,
    "name": "Shower Curtain Rose Gold Pro",
    "price": 326,
    "stock": 18,
    "tags": "bathroom, decor, waterproof, style"
  },
  {
    "id": 851,
    "name": "Compact Bookshelf",
    "price": 215,
    "stock": 4,
    "tags": "storage, organization, books, display"
  },
  {
    "id": 852,
    "name": "Balance Board Blue",
    "price": 457,
    "stock": 2,
    "tags": "stability, core, workout, training"
  },
  {
    "id": 853,
    "name": "Elite Laptop Cooling Pad 3.0",
    "price": 300,
    "stock": 10,
    "tags": "gaming, work, temperature, performance"
  },
  {
    "id": 854,
    "name": "Noise Cancelling Earbuds",
    "price": 494,
    "stock": 13,
    "tags": "travel, music, focus, work"
  },
  {
    "id": 855,
    "name": "Resistance Bands Red",
    "price": 309,
    "stock": 12,
    "tags": "workout, strength, portable, exercise"
  },
  {
    "id": 856,
    "name": "Advanced Humidifier Max",
    "price": 420,
    "stock": 7,
    "tags": "air, health, sleep, dry skin"
  },
  {
    "id": 857,
    "name": "Bed Sheet Set",
    "price": 581,
    "stock": 15,
    "tags": "bedroom, comfort, sleep, cotton"
  },
  {
    "id": 858,
    "name": "Pro Throw Pillow Set White",
    "price": 192,
    "stock": 18,
    "tags": "comfort, decor, couch, style"
  },
  {
    "id": 859,
    "name": "Laptop Stand",
    "price": 510,
    "stock": 15,
    "tags": "ergonomic, work, posture, desk"
  },
  {
    "id": 860,
    "name": "Compact Weighted Blanket",
    "price": 78,
    "stock": 17,
    "tags": "sleep, anxiety, comfort, relaxation"
  },
  {
    "id": 861,
    "name": "Fitness Tracker",
    "price": 338,
    "stock": 15,
    "tags": "health, steps, exercise, monitoring"
  },
  {
    "id": 862,
    "name": "Coffee Maker",
    "price": 90,
    "stock": 2,
    "tags": "morning, kitchen, caffeine, brewing"
  },
  {
    "id": 863,
    "name": "Vacuum Cleaner",
    "price": 554,
    "stock": 5,
    "tags": "cleaning, home, floors, maintenance"
  },
  {
    "id": 864,
    "name": "Balance Board",
    "price": 374,
    "stock": 2,
    "tags": "stability, core, workout, training"
  },
  {
    "id": 865,
    "name": "Gym Bag",
    "price": 53,
    "stock": 15,
    "tags": "storage, travel, workout, organization"
  },
  {
    "id": 866,
    "name": "Portable Power Bank 3.0",
    "price": 272,
    "stock": 5,
    "tags": "travel, phone, battery, tech"
  },
  {
    "id": 867,
    "name": "Deluxe Noise Cancelling Earbuds",
    "price": 358,
    "stock": 11,
    "tags": "travel, music, focus, work"
  },
  {
    "id": 868,
    "name": "Stapler Silver",
    "price": 207,
    "stock": 13,
    "tags": "office supplies, documents, desk, organization"
  },
  {
    "id": 869,
    "name": "Foam Roller",
    "price": 204,
    "stock": 8,
    "tags": "recovery, massage, flexibility, muscle"
  },
  {
    "id": 870,
    "name": "Exercise Bike Blue",
    "price": 288,
    "stock": 17,
    "tags": "cardio, home gym, cycling, fitness"
  },
  {
    "id": 871,
    "name": "Pro Jump Rope Blue",
    "price": 372,
    "stock": 8,
    "tags": "cardio, workout, portable, fat burning"
  },
  {
    "id": 872,
    "name": "Massage Gun",
    "price": 254,
    "stock": 0,
    "tags": "recovery, muscle, relaxation, soreness"
  },
  {
    "id": 873,
    "name": "Wireless Charger Pad 3.0",
    "price": 540,
    "stock": 12,
    "tags": "phone, charging, convenient, desk"
  },
  {
    "id": 874,
    "name": "Shower Curtain Blue",
    "price": 575,
    "stock": 12,
    "tags": "bathroom, decor, waterproof, style"
  },
  {
    "id": 875,
    "name": "Deluxe Balance Board",
    "price": 75,
    "stock": 17,
    "tags": "stability, core, workout, training"
  },
  {
    "id": 876,
    "name": "Pen Holder",
    "price": 470,
    "stock": 0,
    "tags": "desk, organization, storage, supplies"
  },
  {
    "id": 877,
    "name": "Classic VR Headset",
    "price": 638,
    "stock": 15,
    "tags": "gaming, virtual reality, immersive, entertainment"
  },
  {
    "id": 878,
    "name": "Elite Water Bottle with Time Marker",
    "price": 370,
    "stock": 11,
    "tags": "hydration, fitness, tracking, health"
  },
  {
    "id": 879,
    "name": "Classic Blue Light Glasses",
    "price": 275,
    "stock": 7,
    "tags": "coding, eyes, screen, health"
  },
  {
    "id": 880,
    "name": "Phone Case White",
    "price": 610,
    "stock": 20,
    "tags": "protection, style, drop, phone"
  },
  {
    "id": 881,
    "name": "Deluxe Ankle Weights 2.0",
    "price": 230,
    "stock": 13,
    "tags": "cardio, strength, workout, resistance"
  },
  {
    "id": 882,
    "name": "Blue Light Glasses",
    "price": 127,
    "stock": 14,
    "tags": "coding, eyes, screen, health"
  },
  {
    "id": 883,
    "name": "Ab Roller",
    "price": 29,
    "stock": 1,
    "tags": "core, abs, workout, strength"
  },
  {
    "id": 884,
    "name": "Shower Curtain",
    "price": 486,
    "stock": 11,
    "tags": "bathroom, decor, waterproof, style"
  },
  {
    "id": 885,
    "name": "Premium Water Bottle with Time Marker",
    "price": 365,
    "stock": 13,
    "tags": "hydration, fitness, tracking, health"
  },
  {
    "id": 886,
    "name": "Advanced Treadmill",
    "price": 60,
    "stock": 15,
    "tags": "running, cardio, home gym, exercise"
  },
  {
    "id": 887,
    "name": "Bath Towel Set",
    "price": 323,
    "stock": 15,
    "tags": "bathroom, soft, absorbent, luxury"
  },
  {
    "id": 888,
    "name": "Ergonomic Office Chair",
    "price": 498,
    "stock": 3,
    "tags": "work, back pain, desk, comfort"
  },
  {
    "id": 889,
    "name": "Air Purifier",
    "price": 60,
    "stock": 18,
    "tags": "allergies, clean air, health, home"
  },
  {
    "id": 890,
    "name": "Advanced Pull Up Bar",
    "price": 47,
    "stock": 13,
    "tags": "strength, home gym, upper body, workout"
  },
  {
    "id": 891,
    "name": "Portable Power Bank",
    "price": 174,
    "stock": 12,
    "tags": "travel, phone, battery, tech"
  },
  {
    "id": 892,
    "name": "Pull Up Bar",
    "price": 307,
    "stock": 9,
    "tags": "strength, home gym, upper body, workout"
  },
  {
    "id": 893,
    "name": "Wireless Charger Pad",
    "price": 109,
    "stock": 8,
    "tags": "phone, charging, convenient, desk"
  },
  {
    "id": 894,
    "name": "Smart Light Bulb",
    "price": 491,
    "stock": 3,
    "tags": "home automation, lighting, energy, ambiance"
  },
  {
    "id": 895,
    "name": "Cable Management Box",
    "price": 459,
    "stock": 8,
    "tags": "organization, tidy, desk, wires"
  },
  {
    "id": 896,
    "name": "Classic Water Bottle with Time Marker",
    "price": 376,
    "stock": 8,
    "tags": "hydration, fitness, tracking, health"
  },
  {
    "id": 897,
    "name": "Premium HDMI Cable",
    "price": 630,
    "stock": 5,
    "tags": "monitor, display, gaming, streaming"
  },
  {
    "id": 898,
    "name": "Humidifier",
    "price": 57,
    "stock": 6,
    "tags": "air, health, sleep, dry skin"
  },
  {
    "id": 899,
    "name": "Ab Roller",
    "price": 41,
    "stock": 4,
    "tags": "core, abs, workout, strength"
  },
  {
    "id": 900,
    "name": "Desk Mat",
    "price": 606,
    "stock": 12,
    "tags": "mouse, keyboard, desk, protection"
  },
  {
    "id": 901,
    "name": "Cutting Board Red",
    "price": 569,
    "stock": 8,
    "tags": "kitchen, cooking, food prep, durable"
  },
  {
    "id": 902,
    "name": "Air Fryer Red",
    "price": 565,
    "stock": 12,
    "tags": "cooking, healthy, kitchen, crispy"
  },
  {
    "id": 903,
    "name": "HDMI Cable",
    "price": 95,
    "stock": 7,
    "tags": "monitor, display, gaming, streaming"
  },
  {
    "id": 904,
    "name": "Water Bottle with Time Marker",
    "price": 124,
    "stock": 17,
    "tags": "hydration, fitness, tracking, health"
  },
  {
    "id": 905,
    "name": "Elite Desk Mat",
    "price": 581,
    "stock": 13,
    "tags": "mouse, keyboard, desk, protection"
  },
  {
    "id": 906,
    "name": "Ergonomic Mouse Pad",
    "price": 597,
    "stock": 16,
    "tags": "wrist support, comfort, desk, gaming"
  },
  {
    "id": 907,
    "name": "Compact Sticky Notes",
    "price": 28,
    "stock": 11,
    "tags": "reminders, planning, organization, notes"
  },
  {
    "id": 908,
    "name": "Security Camera Red",
    "price": 372,
    "stock": 2,
    "tags": "safety, monitoring, home, surveillance"
  },
  {
    "id": 909,
    "name": "Coffee Maker",
    "price": 382,
    "stock": 9,
    "tags": "morning, kitchen, caffeine, brewing"
  },
  {
    "id": 910,
    "name": "Throw Pillow Set",
    "price": 252,
    "stock": 8,
    "tags": "comfort, decor, couch, style"
  },
  {
    "id": 911,
    "name": "Elite Balance Board 2.0",
    "price": 44,
    "stock": 3,
    "tags": "stability, core, workout, training"
  },
  {
    "id": 912,
    "name": "Premium Blender",
    "price": 130,
    "stock": 19,
    "tags": "smoothies, kitchen, healthy, breakfast"
  },
  {
    "id": 913,
    "name": "Treadmill",
    "price": 141,
    "stock": 15,
    "tags": "running, cardio, home gym, exercise"
  },
  {
    "id": 914,
    "name": "Planner",
    "price": 77,
    "stock": 15,
    "tags": "productivity, planning, goals, organization"
  },
  {
    "id": 915,
    "name": "4K Webcam",
    "price": 713,
    "stock": 7,
    "tags": "streaming, video, work, meetings"
  },
  {
    "id": 916,
    "name": "Essential Jump Rope",
    "price": 197,
    "stock": 19,
    "tags": "cardio, workout, portable, fat burning"
  },
  {
    "id": 917,
    "name": "Wireless Keyboard Mouse Combo",
    "price": 659,
    "stock": 13,
    "tags": "work, desk, wireless, ergonomic"
  },
  {
    "id": 918,
    "name": "Laptop Stand",
    "price": 454,
    "stock": 6,
    "tags": "ergonomic, work, posture, desk"
  },
  {
    "id": 919,
    "name": "Pro Phone Stand",
    "price": 527,
    "stock": 0,
    "tags": "desk, phone, video, hands-free"
  },
  {
    "id": 920,
    "name": "Smart Wireless Bluetooth Headphones",
    "price": 781,
    "stock": 8,
    "tags": "music, audio, wireless, travel"
  },
  {
    "id": 921,
    "name": "Advanced Shower Curtain",
    "price": 340,
    "stock": 6,
    "tags": "bathroom, decor, waterproof, style"
  },
  {
    "id": 922,
    "name": "Compact Jump Rope 3.0",
    "price": 76,
    "stock": 1,
    "tags": "cardio, workout, portable, fat burning"
  },
  {
    "id": 923,
    "name": "Advanced Throw Pillow Set",
    "price": 26,
    "stock": 3,
    "tags": "comfort, decor, couch, style"
  },
  {
    "id": 924,
    "name": "Essential Wireless Charger Pad Silver",
    "price": 748,
    "stock": 12,
    "tags": "phone, charging, convenient, desk"
  },
  {
    "id": 925,
    "name": "Robot Vacuum White 3.0",
    "price": 337,
    "stock": 19,
    "tags": "automated, cleaning, smart home, convenient"
  },
  {
    "id": 926,
    "name": "Stapler Silver",
    "price": 553,
    "stock": 1,
    "tags": "office supplies, documents, desk, organization"
  },
  {
    "id": 927,
    "name": "Elite Stapler Max",
    "price": 36,
    "stock": 0,
    "tags": "office supplies, documents, desk, organization"
  },
  {
    "id": 928,
    "name": "Cutting Board",
    "price": 373,
    "stock": 6,
    "tags": "kitchen, cooking, food prep, durable"
  },
  {
    "id": 929,
    "name": "Bath Towel Set",
    "price": 348,
    "stock": 2,
    "tags": "bathroom, soft, absorbent, luxury"
  },
  {
    "id": 930,
    "name": "Essential Mechanical Gaming Keyboard Max",
    "price": 585,
    "stock": 15,
    "tags": "gaming, typing, clicky, setup"
  },
  {
    "id": 931,
    "name": "Humidifier Black",
    "price": 80,
    "stock": 1,
    "tags": "air, health, sleep, dry skin"
  },
  {
    "id": 932,
    "name": "Pull Up Bar",
    "price": 51,
    "stock": 6,
    "tags": "strength, home gym, upper body, workout"
  },
  {
    "id": 933,
    "name": "Premium Foam Roller 2.0",
    "price": 32,
    "stock": 0,
    "tags": "recovery, massage, flexibility, muscle"
  },
  {
    "id": 934,
    "name": "Wireless Earbuds",
    "price": 213,
    "stock": 0,
    "tags": "music, running, commute, workout"
  },
  {
    "id": 935,
    "name": "Smart Light Bulb",
    "price": 208,
    "stock": 19,
    "tags": "home automation, lighting, energy, ambiance"
  },
  {
    "id": 936,
    "name": "Bath Towel Set",
    "price": 473,
    "stock": 11,
    "tags": "bathroom, soft, absorbent, luxury"
  },
  {
    "id": 937,
    "name": "Throw Pillow Set 2.0",
    "price": 532,
    "stock": 5,
    "tags": "comfort, decor, couch, style"
  },
  {
    "id": 938,
    "name": "Gym Bag",
    "price": 27,
    "stock": 1,
    "tags": "storage, travel, workout, organization"
  },
  {
    "id": 939,
    "name": "Bookshelf 2.0",
    "price": 433,
    "stock": 12,
    "tags": "storage, organization, books, display"
  },
  {
    "id": 940,
    "name": "Advanced Exercise Ball Green",
    "price": 387,
    "stock": 11,
    "tags": "core, balance, home gym, workout"
  },
  {
    "id": 941,
    "name": "Classic Kitchen Knife Set",
    "price": 598,
    "stock": 18,
    "tags": "cooking, sharp, chef, utensils"
  },
  {
    "id": 942,
    "name": "Kitchen Knife Set 2.0",
    "price": 197,
    "stock": 2,
    "tags": "cooking, sharp, chef, utensils"
  },
  {
    "id": 943,
    "name": "Pro HDMI Cable Gray",
    "price": 714,
    "stock": 0,
    "tags": "monitor, display, gaming, streaming"
  },
  {
    "id": 944,
    "name": "Weighted Blanket",
    "price": 361,
    "stock": 12,
    "tags": "sleep, anxiety, comfort, relaxation"
  },
  {
    "id": 945,
    "name": "Essential Treadmill Red",
    "price": 266,
    "stock": 9,
    "tags": "running, cardio, home gym, exercise"
  },
  {
    "id": 946,
    "name": "Advanced Sticky Notes Gray",
    "price": 181,
    "stock": 15,
    "tags": "reminders, planning, organization, notes"
  },
  {
    "id": 947,
    "name": "Weighted Blanket",
    "price": 108,
    "stock": 17,
    "tags": "sleep, anxiety, comfort, relaxation"
  },
  {
    "id": 948,
    "name": "Pull Up Bar White",
    "price": 42,
    "stock": 8,
    "tags": "strength, home gym, upper body, workout"
  },
  {
    "id": 949,
    "name": "Foam Roller Blue",
    "price": 498,
    "stock": 3,
    "tags": "recovery, massage, flexibility, muscle"
  },
  {
    "id": 950,
    "name": "Advanced Ankle Weights",
    "price": 220,
    "stock": 10,
    "tags": "cardio, strength, workout, resistance"
  },
  {
    "id": 951,
    "name": "Ab Roller",
    "price": 103,
    "stock": 12,
    "tags": "core, abs, workout, strength"
  },
  {
    "id": 952,
    "name": "Ultra Bookshelf",
    "price": 671,
    "stock": 7,
    "tags": "storage, organization, books, display"
  },
  {
    "id": 953,
    "name": "Air Purifier",
    "price": 472,
    "stock": 5,
    "tags": "allergies, clean air, health, home"
  },
  {
    "id": 954,
    "name": "Jump Rope",
    "price": 307,
    "stock": 8,
    "tags": "cardio, workout, portable, fat burning"
  },
  {
    "id": 955,
    "name": "Ergonomic Mouse Pad",
    "price": 668,
    "stock": 0,
    "tags": "wrist support, comfort, desk, gaming"
  },
  {
    "id": 956,
    "name": "Elite Adjustable Kettlebell Plus",
    "price": 153,
    "stock": 10,
    "tags": "strength, workout, versatile, training"
  },
  {
    "id": 957,
    "name": "Advanced Gym Bag",
    "price": 396,
    "stock": 4,
    "tags": "storage, travel, workout, organization"
  },
  {
    "id": 958,
    "name": "Wireless Earbuds",
    "price": 77,
    "stock": 17,
    "tags": "music, running, commute, workout"
  },
  {
    "id": 959,
    "name": "Pull Up Bar",
    "price": 188,
    "stock": 9,
    "tags": "strength, home gym, upper body, workout"
  },
  {
    "id": 960,
    "name": "Plant for Desk",
    "price": 613,
    "stock": 17,
    "tags": "decor, air quality, office, nature"
  },
  {
    "id": 961,
    "name": "Deluxe Pull Up Bar",
    "price": 107,
    "stock": 19,
    "tags": "strength, home gym, upper body, workout"
  },
  {
    "id": 962,
    "name": "Pro Wireless Earbuds",
    "price": 68,
    "stock": 10,
    "tags": "music, running, commute, workout"
  },
  {
    "id": 963,
    "name": "Humidifier",
    "price": 590,
    "stock": 5,
    "tags": "air, health, sleep, dry skin"
  },
  {
    "id": 964,
    "name": "Cable Management Box",
    "price": 94,
    "stock": 16,
    "tags": "organization, tidy, desk, wires"
  },
  {
    "id": 965,
    "name": "Pro Water Bottle with Time Marker",
    "price": 176,
    "stock": 17,
    "tags": "hydration, fitness, tracking, health"
  },
  {
    "id": 966,
    "name": "Standing Desk",
    "price": 184,
    "stock": 10,
    "tags": "health, work, adjustable, ergonomic"
  },
  {
    "id": 967,
    "name": "Planner",
    "price": 230,
    "stock": 15,
    "tags": "productivity, planning, goals, organization"
  },
  {
    "id": 968,
    "name": "Thermal Insulated Flask",
    "price": 33,
    "stock": 14,
    "tags": "hiking, cold, winter, outdoor"
  },
  {
    "id": 969,
    "name": "Premium Ergonomic Office Chair Green",
    "price": 328,
    "stock": 5,
    "tags": "work, back pain, desk, comfort"
  },
  {
    "id": 970,
    "name": "Jump Rope",
    "price": 367,
    "stock": 1,
    "tags": "cardio, workout, portable, fat burning"
  },
  {
    "id": 971,
    "name": "VR Headset Red",
    "price": 464,
    "stock": 3,
    "tags": "gaming, virtual reality, immersive, entertainment"
  },
  {
    "id": 972,
    "name": "Elite Laptop Stand",
    "price": 257,
    "stock": 3,
    "tags": "ergonomic, work, posture, desk"
  },
  {
    "id": 973,
    "name": "Smart Thermostat",
    "price": 330,
    "stock": 19,
    "tags": "energy, temperature, home automation, savings"
  },
  {
    "id": 974,
    "name": "Laptop Cooling Pad 3.0",
    "price": 412,
    "stock": 4,
    "tags": "gaming, work, temperature, performance"
  },
  {
    "id": 975,
    "name": "Pro Wireless Gaming Mouse Max",
    "price": 597,
    "stock": 4,
    "tags": "gaming, pc, precision, setup"
  },
  {
    "id": 976,
    "name": "Smart Ergonomic Office Chair",
    "price": 210,
    "stock": 14,
    "tags": "work, back pain, desk, comfort"
  },
  {
    "id": 977,
    "name": "VR Headset",
    "price": 487,
    "stock": 15,
    "tags": "gaming, virtual reality, immersive, entertainment"
  },
  {
    "id": 978,
    "name": "Blue Light Glasses Rose Gold",
    "price": 688,
    "stock": 2,
    "tags": "coding, eyes, screen, health"
  },
  {
    "id": 979,
    "name": "Deluxe Wireless Earbuds",
    "price": 794,
    "stock": 2,
    "tags": "music, running, commute, workout"
  },
  {
    "id": 980,
    "name": "Compact Bookshelf",
    "price": 34,
    "stock": 17,
    "tags": "storage, organization, books, display"
  },
  {
    "id": 981,
    "name": "Planner",
    "price": 385,
    "stock": 8,
    "tags": "productivity, planning, goals, organization"
  },
  {
    "id": 982,
    "name": "Stainless Steel Water Bottle",
    "price": 129,
    "stock": 13,
    "tags": "hydration, eco-friendly, outdoor, sports"
  },
  {
    "id": 983,
    "name": "Pro Balance Board Max",
    "price": 139,
    "stock": 13,
    "tags": "stability, core, workout, training"
  },
  {
    "id": 984,
    "name": "Essential Blue Light Glasses",
    "price": 512,
    "stock": 18,
    "tags": "coding, eyes, screen, health"
  },
  {
    "id": 985,
    "name": "Blender",
    "price": 224,
    "stock": 20,
    "tags": "smoothies, kitchen, healthy, breakfast"
  },
  {
    "id": 986,
    "name": "Noise Cancelling Earbuds Red",
    "price": 499,
    "stock": 16,
    "tags": "travel, music, focus, work"
  },
  {
    "id": 987,
    "name": "Water Bottle with Time Marker Max",
    "price": 142,
    "stock": 3,
    "tags": "hydration, fitness, tracking, health"
  },
  {
    "id": 988,
    "name": "Compact Monitor Arm",
    "price": 199,
    "stock": 8,
    "tags": "desk, ergonomic, adjustable, space saving"
  },
  {
    "id": 989,
    "name": "LED Monitor",
    "price": 465,
    "stock": 14,
    "tags": "gaming, work, display, screen"
  },
  {
    "id": 990,
    "name": "Premium Coffee Maker",
    "price": 179,
    "stock": 15,
    "tags": "morning, kitchen, caffeine, brewing"
  },
  {
    "id": 991,
    "name": "Wireless Charger Pad",
    "price": 54,
    "stock": 5,
    "tags": "phone, charging, convenient, desk"
  },
  {
    "id": 992,
    "name": "USB-C Fast Charger Max",
    "price": 591,
    "stock": 20,
    "tags": "phone, charging, tech, portable"
  },
  {
    "id": 993,
    "name": "Exercise Ball",
    "price": 311,
    "stock": 14,
    "tags": "core, balance, home gym, workout"
  },
  {
    "id": 994,
    "name": "VR Headset",
    "price": 270,
    "stock": 2,
    "tags": "gaming, virtual reality, immersive, entertainment"
  },
  {
    "id": 995,
    "name": "Bath Towel Set",
    "price": 465,
    "stock": 11,
    "tags": "bathroom, soft, absorbent, luxury"
  },
  {
    "id": 996,
    "name": "Cable Management Box 2.0",
    "price": 316,
    "stock": 8,
    "tags": "organization, tidy, desk, wires"
  },
  {
    "id": 997,
    "name": "Exercise Ball",
    "price": 46,
    "stock": 13,
    "tags": "core, balance, home gym, workout"
  },
  {
    "id": 998,
    "name": "Smart USB-C Fast Charger",
    "price": 270,
    "stock": 8,
    "tags": "phone, charging, tech, portable"
  },
  {
    "id": 999,
    "name": "Resistance Bands",
    "price": 136,
    "stock": 14,
    "tags": "workout, strength, portable, exercise"
  },
  {
    "id": 1000,
    "name": "Elite Thermal Insulated Flask",
    "price": 23,
    "stock": 1,
    "tags": "hiking, cold, winter, outdoor"
  }
];

module.exports = products;