/* =====================================================================
   SITE SETTINGS  -  edit this file to change contact details, the menu
   and the image style for ALL pages at once.
   ===================================================================== */
const SITE = {
  name: "RoboJung",
  fullName: "RoboJung Robotics",
  tagline: "Learn it. Build it. Buy it. All under one roof.",

  // Contact details (shown in the header, footer and Contact page)
  phone: "+91 91401 85377",        // how the number is displayed
  whatsapp: "919140185377",        // digits only: country code + number, no + or spaces
  email: "robojungrobotics@gmail.com",   // change to hello@robojung.com once that email works
  youtube: "https://www.youtube.com/@robojung",   // paste your real channel link
  instagram: "",                   // add a link to show it in the footer, leave "" to hide
  location: "Bengaluru, India. Online classes worldwide.",

  // Logos (put your files in the images folder and keep these names, or change them here)
  logoIcon: "images/favicon.png",  // small robot head shown in the top bar
  logoFull: "images/logo.png",     // full logo shown in the footer

  // How every image looks: "rounded" | "soft" | "sharp" | "circle" | "polaroid"
  // (More control, like ratio and shadow, is in css/style.css under "IMAGE STYLE")
  imageStyle: "rounded",

  // Top menu: [label, page file]
  nav: [
    ["Home", "index.html"],
    ["Classes", "classes.html"],
    ["Store", "store.html"],
    ["Projects", "projects.html"],
    ["Contact", "contact.html"]
  ]
};
