/* =====================================================================
   STORE PRODUCTS  -  add, edit or delete products here. The Store page
   builds itself from this list, so you never touch store.html.

   To ADD a product: copy one { ... }, block, paste it below, change the
   values, and put its photo in images/products/.

   Fields
     name      product name
     category  groups products under filter buttons (e.g. "Kits", "Sensors")
     image     photo path, e.g. "images/products/arduino-kit.jpg"
     desc      one or two lines about it
     price     number in rupees, e.g. 1499.  Use null to show "Ask for price"
     inStock   true or false
   ===================================================================== */
const PRODUCTS = [
  {
    name: "Arduino Starter Kit",
    category: "Kits",
    image: "images/products/arduino-kit.jpg",
    desc: "Board, breadboard, jumper wires and basic parts to start building real circuits.",
    price: null,          // example with a price:  price: 1499,
    inStock: true
  },
  {
    name: "DIY Robot Kit",
    category: "Kits",
    image: "images/products/diy-robot-kit.jpg",
    desc: "Build and program your own moving robot, step by step.",
    price: null,
    inStock: true
  },
  {
    name: "LED Circuit Kit",
    category: "Kits",
    image: "images/products/led-starter-kit.jpg",
    desc: "LEDs, resistors, transistors and capacitors. Perfect for first circuits like the blinking LED project.",
    price: null,
    inStock: true
  },
  {
    name: "Sensor Pack",
    category: "Sensors",
    image: "images/products/sensor-pack.jpg",
    desc: "Ultrasonic, IR and light sensors so robots can see and react.",
    price: null,
    inStock: true
  },
  {
    name: "Motor + Driver Set",
    category: "Motors",
    image: "images/products/motor-driver.jpg",
    desc: "DC motors and a motor driver for movement and speed control.",
    price: null,
    inStock: true
  },
  {
    name: "Robot Chassis Kit",
    category: "Motors",
    image: "images/products/robot-chassis.jpg",
    desc: "Frame, wheels and mounts to build your robot on.",
    price: null,
    inStock: true
  }
];
