// Product data. Each key is the URL slug, so the page lives at /product/<slug>.
// To add another product, add another entry here. No new page file is needed.
export const products = {
  "roller-blinds-blackout-bamberg-bamberg-01": {
    name: "Roller Blinds Blackout - Bamberg 01",
    category: "Roller Blinds",
    tags: ["Roller Blinds", "Blackout"],
    intro:
      "Full blackout coverage with a refined look, made for home theatres, bedrooms and quiet areas.",
    // Taken from the live Vista product page
    features: [
      "Daylight control",
      "Privacy",
      "Solar (UV) protection",
      "Flame resistance",
      "Dust and dirt repellence",
    ],
    highlights: ["Glare Reduction", "Eco Friendly", "Wrinkle Free Fabric", "UV Protection"],
    specs: [
      ["Construction", "100% Polyester"],
      ["Openness Factor", "0%"],
      ["Fabric Thickness", "0.48 mm"],
      ["Fabric Weight", "355 GSM"],
      ["Fabric Width", "230 cm"],
    ],
    operations: [
      "Manual chain operated",
      "Switch operated (wall-mounted button)",
      "Remote controlled",
      "Sun sensor (opens or closes based on sunlight)",
      "Voice controlled (Alexa or Google Home)",
    ],
    // Put files in public/images and list them here, e.g. "/images/bamberg-1.jpg"
    photos: ["/images/blind-01.jpg", "/images/blind-02.jpg", "/images/blind-03.jpg"],
  },
};