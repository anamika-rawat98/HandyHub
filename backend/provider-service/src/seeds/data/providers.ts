// Fictional development seed data. All prices are illustrative CAD amounts.
// Resolve subcategorySlug to subcategoryId before inserting into MongoDB.

type SeedService = {
  subcategorySlug: string;
  specializations: string[];
  pricingType: "hourly" | "fixed" | "per_visit";
  price: number;
  supportedTaskSizes?: ("small" | "medium" | "large")[];
};

type SeedProvider = {
  name: string;
  description: string;
  email: string;
  phone: string;
  city: string;
  province: string;
  serviceAreas: string[];
  services: SeedService[];
};

export const providers: SeedProvider[] = [
  {
    name: "Marcus Bennett",
    description:
      "I repair faucets and pipes, clear clogged drains, and fix sticking doors, loose locks and worn window seals.",
    email: "home-repairs@example.com",
    phone: "519-555-0101",
    city: "Cambridge",
    province: "Ontario",
    serviceAreas: ["Cambridge"],
    services: [
      {
        subcategorySlug: "plumbing",
        specializations: ["Faucet repair", "Drain unclogging", "Pipe repair"],
        pricingType: "hourly",
        price: 85,
        supportedTaskSizes: ["small", "medium", "large"],
      },
      {
        subcategorySlug: "door-window-repair",
        specializations: [
          "Door alignment",
          "Window seal repair",
          "Lock adjustment",
        ],
        pricingType: "hourly",
        price: 60,
        supportedTaskSizes: ["small", "medium"],
      },
    ],
  },
  {
    name: "Priya Nair",
    description:
      "I help homeowners in Kitchener clear stubborn drains and repair leaking pipes.",
    email: "pipe-care@example.com",
    phone: "519-555-0102",
    city: "Kitchener",
    province: "Ontario",
    serviceAreas: ["Kitchener", "Waterloo"],
    services: [
      {
        subcategorySlug: "plumbing",
        specializations: ["Drain unclogging", "Pipe repair"],
        pricingType: "hourly",
        price: 85,
        supportedTaskSizes: ["small", "medium"],
      },
    ],
  },
  {
    name: "Evan Chen",
    description:
      "I replace worn switches and light fixtures and repair outlets that have stopped working.",
    email: "fixture-works@example.com",
    phone: "519-555-0103",
    city: "Waterloo",
    province: "Ontario",
    serviceAreas: ["Waterloo", "Guelph"],
    services: [
      {
        subcategorySlug: "electrical",
        specializations: [
          "Switch replacement",
          "Light fixture replacement",
          "Outlet repair",
        ],
        pricingType: "hourly",
        price: 110,
        supportedTaskSizes: ["medium", "large"],
      },
    ],
  },
  {
    name: "Leila Haddad",
    description:
      "I realign doors, adjust locks and repair window seals to keep drafts out.",
    email: "door-care@example.com",
    phone: "519-555-0104",
    city: "Guelph",
    province: "Ontario",
    serviceAreas: ["Guelph", "Cambridge", "Kitchener"],
    services: [
      {
        subcategorySlug: "door-window-repair",
        specializations: [
          "Door alignment",
          "Window seal repair",
          "Lock adjustment",
        ],
        pricingType: "hourly",
        price: 60,
        supportedTaskSizes: ["small"],
      },
    ],
  },
  {
    name: "Mateo Silva",
    description:
      "I mow and edge lawns and look after flower beds, from planting new flowers to pulling weeds.",
    email: "green-lawn@example.com",
    phone: "519-555-0105",
    city: "Cambridge",
    province: "Ontario",
    serviceAreas: ["Cambridge", "Kitchener"],
    services: [
      {
        subcategorySlug: "lawn-mowing",
        specializations: ["Grass cutting", "Lawn edging"],
        pricingType: "per_visit",
        price: 55,
        supportedTaskSizes: ["small", "medium", "large"],
      },
      {
        subcategorySlug: "gardening",
        specializations: ["Flower bed maintenance", "Planting", "Weeding"],
        pricingType: "hourly",
        price: 40,
        supportedTaskSizes: ["small", "medium"],
      },
    ],
  },
  {
    name: "Hannah Brooks",
    description:
      "I help gardeners in Kitchener put in new plants and keep weeds under control.",
    email: "garden-works@example.com",
    phone: "519-555-0106",
    city: "Kitchener",
    province: "Ontario",
    serviceAreas: ["Kitchener"],
    services: [
      {
        subcategorySlug: "gardening",
        specializations: ["Planting", "Weeding"],
        pricingType: "hourly",
        price: 45,
        supportedTaskSizes: ["small", "medium"],
      },
    ],
  },
  {
    name: "Kwame Mensah",
    description:
      "I care for small trees and prune branches to keep them clear of paths and garden beds.",
    email: "branch-care@example.com",
    phone: "519-555-0107",
    city: "Waterloo",
    province: "Ontario",
    serviceAreas: ["Waterloo", "Guelph", "Cambridge"],
    services: [
      {
        subcategorySlug: "tree-trimming",
        specializations: ["Branch pruning", "Small tree maintenance"],
        pricingType: "fixed",
        price: 185,
        supportedTaskSizes: ["medium", "large"],
      },
    ],
  },
  {
    name: "Chloé Tremblay",
    description:
      "I clear snow from driveways and walkways and treat icy patches around your home.",
    email: "winter-care@example.com",
    phone: "519-555-0108",
    city: "Guelph",
    province: "Ontario",
    serviceAreas: ["Guelph", "Cambridge"],
    services: [
      {
        subcategorySlug: "snow-removal",
        specializations: ["Walkway shoveling", "Driveway clearing"],
        pricingType: "per_visit",
        price: 35,
        supportedTaskSizes: ["small"],
      },
      {
        subcategorySlug: "driveway-salting",
        specializations: ["Walkway deicing", "Ice treatment"],
        pricingType: "per_visit",
        price: 25,
      },
    ],
  },
  {
    name: "Arjun Mehta",
    description:
      "I shovel front walks and clear driveways after snowfalls in Cambridge.",
    email: "snow-crew@example.com",
    phone: "519-555-0109",
    city: "Cambridge",
    province: "Ontario",
    serviceAreas: ["Cambridge", "Kitchener"],
    services: [
      {
        subcategorySlug: "snow-removal",
        specializations: ["Driveway clearing", "Walkway shoveling"],
        pricingType: "per_visit",
        price: 50,
      },
    ],
  },
  {
    name: "Julia Kowalski",
    description:
      "I mow and edge lawns during the growing season, then rake leaves and collect yard debris in the fall.",
    email: "autumn-yard@example.com",
    phone: "519-555-0110",
    city: "Kitchener",
    province: "Ontario",
    serviceAreas: ["Kitchener", "Waterloo", "Guelph"],
    services: [
      {
        subcategorySlug: "leaf-removal",
        specializations: ["Leaf raking", "Yard debris collection"],
        pricingType: "per_visit",
        price: 80,
        supportedTaskSizes: ["small", "medium"],
      },
      {
        subcategorySlug: "lawn-mowing",
        specializations: ["Grass cutting", "Lawn edging"],
        pricingType: "per_visit",
        price: 35,
        supportedTaskSizes: ["medium", "large"],
      },
    ],
  },
  {
    name: "Nadia Hassan",
    description:
      "I clean kitchens and bathrooms and dust surfaces throughout your home.",
    email: "fresh-home@example.com",
    phone: "519-555-0111",
    city: "Waterloo",
    province: "Ontario",
    serviceAreas: ["Waterloo"],
    services: [
      {
        subcategorySlug: "house-cleaning",
        specializations: ["Bathroom cleaning", "Dusting", "Kitchen cleaning"],
        pricingType: "hourly",
        price: 35,
        supportedTaskSizes: ["medium", "large"],
      },
    ],
  },
  {
    name: "Caleb Foster",
    description:
      "I deep clean carpets and give extra attention to spots and stains in high-traffic areas.",
    email: "carpet-care@example.com",
    phone: "519-555-0112",
    city: "Guelph",
    province: "Ontario",
    serviceAreas: ["Guelph", "Cambridge"],
    services: [
      {
        subcategorySlug: "carpet-cleaning",
        specializations: ["Deep carpet cleaning", "Carpet stain treatment"],
        pricingType: "fixed",
        price: 130,
        supportedTaskSizes: ["small"],
      },
    ],
  },
  {
    name: "Isabel Reyes",
    description:
      "I wash windows inside and out for homeowners in Cambridge.",
    email: "clear-windows@example.com",
    phone: "519-555-0113",
    city: "Cambridge",
    province: "Ontario",
    serviceAreas: ["Cambridge", "Kitchener", "Waterloo"],
    services: [
      {
        subcategorySlug: "window-cleaning",
        specializations: ["Interior windows", "Exterior windows"],
        pricingType: "per_visit",
        price: 80,
        supportedTaskSizes: ["small", "medium", "large"],
      },
    ],
  },
  {
    name: "Devon Clarke",
    description:
      "I help you sort and organize your garage, sweep the floor and remove unwanted furniture and clutter.",
    email: "garage-reset@example.com",
    phone: "519-555-0114",
    city: "Burnaby",
    province: "British Columbia",
    serviceAreas: ["Burnaby", "Vancouver"],
    services: [
      {
        subcategorySlug: "garage-cleaning",
        specializations: ["Garage organization", "Garage sweeping"],
        pricingType: "hourly",
        price: 55,
        supportedTaskSizes: ["small", "medium"],
      },
      {
        subcategorySlug: "junk-removal",
        specializations: ["Household clutter removal", "Old furniture removal"],
        pricingType: "per_visit",
        price: 145,
        supportedTaskSizes: ["medium", "large"],
      },
    ],
  },
  {
    name: "Yuki Tanaka",
    description:
      "I come to your home to swap seasonal tires that are already mounted on rims.",
    email: "mobile-wheels@example.com",
    phone: "519-555-0115",
    city: "Waterloo",
    province: "Ontario",
    serviceAreas: ["Waterloo", "Guelph"],
    services: [
      {
        subcategorySlug: "seasonal-tire-change",
        specializations: ["On-rim tire swaps", "Seasonal wheel changes"],
        pricingType: "fixed",
        price: 75,
        supportedTaskSizes: ["medium", "large"],
      },
    ],
  },
  {
    name: "Andre Wallace",
    description:
      "I test car batteries and install replacements at your location in Guelph.",
    email: "battery-assist@example.com",
    phone: "519-555-0116",
    city: "Guelph",
    province: "Ontario",
    serviceAreas: ["Guelph"],
    services: [
      {
        subcategorySlug: "battery-replacement",
        specializations: ["Battery testing", "Car battery installation"],
        pricingType: "fixed",
        price: 75,
        supportedTaskSizes: ["small"],
      },
    ],
  },
  {
    name: "Maya Patel",
    description:
      "I help with the heavy lifting on moving day, from loading boxes to moving furniture.",
    email: "moving-crew@example.com",
    phone: "519-555-0117",
    city: "Cambridge",
    province: "Ontario",
    serviceAreas: ["Cambridge", "Kitchener"],
    services: [
      {
        subcategorySlug: "moving-assistance",
        specializations: ["Loading boxes", "Furniture moving"],
        pricingType: "hourly",
        price: 85,
        supportedTaskSizes: ["small", "medium", "large"],
      },
    ],
  },
  {
    name: "Felix Nguyen",
    description:
      "I put together bed frames and other flat-pack furniture in your home.",
    email: "assembly-works@example.com",
    phone: "519-555-0118",
    city: "Kitchener",
    province: "Ontario",
    serviceAreas: ["Kitchener", "Waterloo"],
    services: [
      {
        subcategorySlug: "furniture-assembly",
        specializations: ["Bed assembly", "Flat-pack furniture"],
        pricingType: "fixed",
        price: 80,
      },
    ],
  },
  {
    name: "Amina Diallo",
    description:
      "I remove old furniture and household clutter when you need to free up space.",
    email: "clutter-crew@example.com",
    phone: "519-555-0119",
    city: "Waterloo",
    province: "Ontario",
    serviceAreas: ["Waterloo", "Guelph", "Cambridge"],
    services: [
      {
        subcategorySlug: "junk-removal",
        specializations: ["Old furniture removal", "Household clutter removal"],
        pricingType: "per_visit",
        price: 140,
        supportedTaskSizes: ["medium", "large"],
      },
    ],
  },
  {
    name: "Owen MacLeod",
    description:
      "I fix dripping faucets, repair leaking pipes and clear blocked drains in Calgary.",
    email: "drain-works@example.com",
    phone: "519-555-0120",
    city: "Calgary",
    province: "Alberta",
    serviceAreas: ["Calgary"],
    services: [
      {
        subcategorySlug: "plumbing",
        specializations: ["Drain unclogging", "Pipe repair", "Faucet repair"],
        pricingType: "hourly",
        price: 75,
        supportedTaskSizes: ["small"],
      },
    ],
  },
  {
    name: "Sofia Martins",
    description:
      "I help homeowners update light fixtures, replace switches and get faulty outlets working again.",
    email: "lighting-care@example.com",
    phone: "519-555-0121",
    city: "Edmonton",
    province: "Alberta",
    serviceAreas: ["Edmonton"],
    services: [
      {
        subcategorySlug: "electrical",
        specializations: [
          "Switch replacement",
          "Light fixture replacement",
          "Outlet repair",
        ],
        pricingType: "hourly",
        price: 100,
        supportedTaskSizes: ["small", "medium", "large"],
      },
    ],
  },
  {
    name: "Daniel Kim",
    description:
      "I adjust doors that rub against the frame and repair drafty window seals.",
    email: "window-works@example.com",
    phone: "519-555-0122",
    city: "Surrey",
    province: "British Columbia",
    serviceAreas: ["Surrey", "Burnaby"],
    services: [
      {
        subcategorySlug: "door-window-repair",
        specializations: ["Door alignment", "Window seal repair"],
        pricingType: "hourly",
        price: 50,
        supportedTaskSizes: ["small", "medium"],
      },
    ],
  },
  {
    name: "Jaspreet Gill",
    description:
      "I cut grass, tidy lawn edges and clean up fallen leaves and other yard debris.",
    email: "yard-crew@example.com",
    phone: "519-555-0123",
    city: "Edmonton",
    province: "Alberta",
    serviceAreas: ["Edmonton"],
    services: [
      {
        subcategorySlug: "lawn-mowing",
        specializations: ["Grass cutting", "Lawn edging"],
        pricingType: "per_visit",
        price: 45,
        supportedTaskSizes: ["medium", "large"],
      },
      {
        subcategorySlug: "leaf-removal",
        specializations: ["Leaf raking", "Yard debris collection"],
        pricingType: "per_visit",
        price: 75,
        supportedTaskSizes: ["small"],
      },
    ],
  },
  {
    name: "Elena Petrova",
    description:
      "I plant flowers, pull weeds and maintain garden beds throughout the growing season.",
    email: "flower-care@example.com",
    phone: "519-555-0124",
    city: "Guelph",
    province: "Ontario",
    serviceAreas: ["Guelph", "Cambridge"],
    services: [
      {
        subcategorySlug: "gardening",
        specializations: ["Planting", "Weeding", "Flower bed maintenance"],
        pricingType: "hourly",
        price: 70,
        supportedTaskSizes: ["small"],
      },
    ],
  },
  {
    name: "Noah Campbell",
    description:
      "I prune overgrown branches and look after small trees in residential yards.",
    email: "tree-works@example.com",
    phone: "519-555-0125",
    city: "Cambridge",
    province: "Ontario",
    serviceAreas: ["Cambridge", "Kitchener", "Waterloo"],
    services: [
      {
        subcategorySlug: "tree-trimming",
        specializations: ["Branch pruning", "Small tree maintenance"],
        pricingType: "fixed",
        price: 175,
        supportedTaskSizes: ["small", "medium", "large"],
      },
    ],
  },
  {
    name: "Zara Mahmood",
    description:
      "I shovel walkways, clear driveways and treat slippery spots after snow and freezing rain.",
    email: "ice-care@example.com",
    phone: "519-555-0126",
    city: "Calgary",
    province: "Alberta",
    serviceAreas: ["Calgary"],
    services: [
      {
        subcategorySlug: "driveway-salting",
        specializations: ["Walkway deicing", "Ice treatment"],
        pricingType: "per_visit",
        price: 40,
        supportedTaskSizes: ["small", "medium"],
      },
      {
        subcategorySlug: "snow-removal",
        specializations: ["Walkway shoveling", "Driveway clearing"],
        pricingType: "per_visit",
        price: 35,
      },
    ],
  },
  {
    name: "Liam Osei",
    description:
      "I clear snow from driveways and shovel paths from the sidewalk to your door.",
    email: "snow-path@example.com",
    phone: "519-555-0127",
    city: "Waterloo",
    province: "Ontario",
    serviceAreas: ["Waterloo", "Guelph"],
    services: [
      {
        subcategorySlug: "snow-removal",
        specializations: ["Driveway clearing", "Walkway shoveling"],
        pricingType: "per_visit",
        price: 40,
      },
    ],
  },
  {
    name: "Mariana Costa",
    description:
      "I rake leaves and gather loose yard debris for seasonal cleanups in Guelph.",
    email: "leaf-crew@example.com",
    phone: "519-555-0128",
    city: "Guelph",
    province: "Ontario",
    serviceAreas: ["Guelph", "Cambridge", "Kitchener"],
    services: [
      {
        subcategorySlug: "leaf-removal",
        specializations: ["Leaf raking", "Yard debris collection"],
        pricingType: "per_visit",
        price: 70,
        supportedTaskSizes: ["small"],
      },
    ],
  },
  {
    name: "Grace Okafor",
    description:
      "I clean kitchens and bathrooms, dust around the house and wash both sides of your windows.",
    email: "home-shine@example.com",
    phone: "519-555-0129",
    city: "Vancouver",
    province: "British Columbia",
    serviceAreas: ["Vancouver", "Burnaby"],
    services: [
      {
        subcategorySlug: "house-cleaning",
        specializations: ["Bathroom cleaning", "Dusting", "Kitchen cleaning"],
        pricingType: "hourly",
        price: 25,
        supportedTaskSizes: ["small", "medium", "large"],
      },
      {
        subcategorySlug: "window-cleaning",
        specializations: ["Interior windows", "Exterior windows"],
        pricingType: "per_visit",
        price: 85,
        supportedTaskSizes: ["small", "medium"],
      },
    ],
  },
  {
    name: "Tariq Rahman",
    description:
      "I treat carpet stains and deep clean the surrounding carpet, especially in busy rooms and hallways.",
    email: "rug-refresh@example.com",
    phone: "519-555-0130",
    city: "Kitchener",
    province: "Ontario",
    serviceAreas: ["Kitchener", "Waterloo"],
    services: [
      {
        subcategorySlug: "carpet-cleaning",
        specializations: ["Deep carpet cleaning", "Carpet stain treatment"],
        pricingType: "fixed",
        price: 120,
        supportedTaskSizes: ["small", "medium"],
      },
    ],
  },
  {
    name: "Alice Wong",
    description:
      "I clean interior and exterior window glass for homes in Waterloo.",
    email: "glass-care@example.com",
    phone: "519-555-0131",
    city: "Waterloo",
    province: "Ontario",
    serviceAreas: ["Waterloo"],
    services: [
      {
        subcategorySlug: "window-cleaning",
        specializations: ["Interior windows", "Exterior windows"],
        pricingType: "per_visit",
        price: 105,
        supportedTaskSizes: ["medium", "large"],
      },
    ],
  },
  {
    name: "Ben Fischer",
    description:
      "I help you organize what you keep in the garage and sweep the floor once everything is in place.",
    email: "garage-works@example.com",
    phone: "519-555-0132",
    city: "Guelph",
    province: "Ontario",
    serviceAreas: ["Guelph", "Cambridge"],
    services: [
      {
        subcategorySlug: "garage-cleaning",
        specializations: ["Garage organization", "Garage sweeping"],
        pricingType: "hourly",
        price: 45,
        supportedTaskSizes: ["small"],
      },
    ],
  },
  {
    name: "Samira Farah",
    description:
      "I swap seasonal wheels at your home and can test your car battery or install a replacement during the visit.",
    email: "wheel-assist@example.com",
    phone: "519-555-0133",
    city: "Red Deer",
    province: "Alberta",
    serviceAreas: ["Red Deer"],
    services: [
      {
        subcategorySlug: "seasonal-tire-change",
        specializations: ["On-rim tire swaps", "Seasonal wheel changes"],
        pricingType: "fixed",
        price: 100,
        supportedTaskSizes: ["small", "medium", "large"],
      },
      {
        subcategorySlug: "battery-replacement",
        specializations: ["Battery testing", "Car battery installation"],
        pricingType: "fixed",
        price: 60,
        supportedTaskSizes: ["small", "medium"],
      },
    ],
  },
  {
    name: "Gabriel Santos",
    description:
      "I check your car battery and fit a new one if the old battery needs replacing.",
    email: "battery-works@example.com",
    phone: "519-555-0134",
    city: "Kitchener",
    province: "Ontario",
    serviceAreas: ["Kitchener", "Waterloo", "Guelph"],
    services: [
      {
        subcategorySlug: "battery-replacement",
        specializations: ["Battery testing", "Car battery installation"],
        pricingType: "fixed",
        price: 65,
        supportedTaskSizes: ["small", "medium"],
      },
    ],
  },
  {
    name: "Ravi Desai",
    description:
      "I load boxes, move furniture and assemble desks, beds and other flat-pack pieces at your new home.",
    email: "move-assist@example.com",
    phone: "519-555-0135",
    city: "Calgary",
    province: "Alberta",
    serviceAreas: ["Calgary"],
    services: [
      {
        subcategorySlug: "moving-assistance",
        specializations: ["Loading boxes", "Furniture moving"],
        pricingType: "hourly",
        price: 75,
        supportedTaskSizes: ["medium", "large"],
      },
      {
        subcategorySlug: "furniture-assembly",
        specializations: [
          "Desk assembly",
          "Bed assembly",
          "Flat-pack furniture",
        ],
        pricingType: "fixed",
        price: 100,
      },
    ],
  },
  {
    name: "Claire Dubois",
    description:
      "I assemble flat-pack furniture, including desks for home offices and bed frames for bedrooms.",
    email: "flat-pack-care@example.com",
    phone: "519-555-0136",
    city: "Vancouver",
    province: "British Columbia",
    serviceAreas: ["Vancouver"],
    services: [
      {
        subcategorySlug: "furniture-assembly",
        specializations: [
          "Bed assembly",
          "Flat-pack furniture",
          "Desk assembly",
        ],
        pricingType: "fixed",
        price: 70,
      },
    ],
  },
  {
    name: "Jordan Ellis",
    description:
      "I haul away unwanted furniture and clutter, then help organize and sweep your garage.",
    email: "clear-space@example.com",
    phone: "519-555-0137",
    city: "Edmonton",
    province: "Alberta",
    serviceAreas: ["Edmonton"],
    services: [
      {
        subcategorySlug: "junk-removal",
        specializations: ["Old furniture removal", "Household clutter removal"],
        pricingType: "per_visit",
        price: 130,
        supportedTaskSizes: ["small", "medium", "large"],
      },
      {
        subcategorySlug: "garage-cleaning",
        specializations: ["Garage sweeping", "Garage organization"],
        pricingType: "hourly",
        price: 60,
        supportedTaskSizes: ["small", "medium"],
      },
    ],
  },
  {
    name: "Lin Zhao",
    description:
      "I work on household plumbing in Vancouver, clearing clogged drains and repairing pipes.",
    email: "tap-care@example.com",
    phone: "519-555-0138",
    city: "Vancouver",
    province: "British Columbia",
    serviceAreas: ["Vancouver", "Burnaby"],
    services: [
      {
        subcategorySlug: "plumbing",
        specializations: ["Drain unclogging", "Pipe repair"],
        pricingType: "hourly",
        price: 100,
        supportedTaskSizes: ["small", "medium"],
      },
    ],
  },
  {
    name: "Amara Thompson",
    description:
      "I repair faulty outlets and replace old switches and light fixtures in Burnaby homes.",
    email: "outlet-works@example.com",
    phone: "519-555-0139",
    city: "Burnaby",
    province: "British Columbia",
    serviceAreas: ["Burnaby", "Vancouver"],
    services: [
      {
        subcategorySlug: "electrical",
        specializations: [
          "Switch replacement",
          "Light fixture replacement",
          "Outlet repair",
        ],
        pricingType: "hourly",
        price: 90,
        supportedTaskSizes: ["medium", "large"],
      },
    ],
  },
  {
    name: "Pavel Novak",
    description:
      "I adjust misaligned doors and locks and repair worn seals around windows.",
    email: "door-fit@example.com",
    phone: "519-555-0140",
    city: "Red Deer",
    province: "Alberta",
    serviceAreas: ["Red Deer"],
    services: [
      {
        subcategorySlug: "door-window-repair",
        specializations: [
          "Door alignment",
          "Window seal repair",
          "Lock adjustment",
        ],
        pricingType: "hourly",
        price: 75,
        supportedTaskSizes: ["small"],
      },
    ],
  },
  {
    name: "Lucía Morales",
    description:
      "I keep lawns trimmed and edged and tend flower beds with seasonal planting and weeding.",
    email: "lawn-path@example.com",
    phone: "519-555-0141",
    city: "Surrey",
    province: "British Columbia",
    serviceAreas: ["Surrey"],
    services: [
      {
        subcategorySlug: "lawn-mowing",
        specializations: ["Grass cutting", "Lawn edging"],
        pricingType: "per_visit",
        price: 35,
        supportedTaskSizes: ["small", "medium", "large"],
      },
      {
        subcategorySlug: "gardening",
        specializations: ["Flower bed maintenance", "Planting", "Weeding"],
        pricingType: "hourly",
        price: 55,
        supportedTaskSizes: ["small", "medium"],
      },
    ],
  },
  {
    name: "Ethan Park",
    description:
      "I plant and weed gardens and help with fall cleanup by raking leaves and collecting yard debris.",
    email: "garden-crew@example.com",
    phone: "519-555-0142",
    city: "Kitchener",
    province: "Ontario",
    serviceAreas: ["Kitchener", "Waterloo"],
    services: [
      {
        subcategorySlug: "gardening",
        specializations: ["Planting", "Weeding"],
        pricingType: "hourly",
        price: 60,
        supportedTaskSizes: ["small", "medium"],
      },
      {
        subcategorySlug: "leaf-removal",
        specializations: ["Yard debris collection", "Leaf raking"],
        pricingType: "per_visit",
        price: 80,
        supportedTaskSizes: ["medium", "large"],
      },
    ],
  },
  {
    name: "Farah Siddiqui",
    description:
      "I maintain small trees and prune branches that have grown too close together.",
    email: "pruning-care@example.com",
    phone: "519-555-0143",
    city: "Calgary",
    province: "Alberta",
    serviceAreas: ["Calgary"],
    services: [
      {
        subcategorySlug: "tree-trimming",
        specializations: ["Branch pruning", "Small tree maintenance"],
        pricingType: "fixed",
        price: 165,
        supportedTaskSizes: ["medium", "large"],
      },
    ],
  },
  {
    name: "Simon Fraser",
    description:
      "I clear snow from paths and driveways and treat ice on walkways around your home.",
    email: "winter-path@example.com",
    phone: "519-555-0144",
    city: "Burnaby",
    province: "British Columbia",
    serviceAreas: ["Burnaby", "Surrey"],
    services: [
      {
        subcategorySlug: "snow-removal",
        specializations: ["Walkway shoveling", "Driveway clearing"],
        pricingType: "per_visit",
        price: 50,
        supportedTaskSizes: ["small"],
      },
      {
        subcategorySlug: "driveway-salting",
        specializations: ["Walkway deicing", "Ice treatment"],
        pricingType: "per_visit",
        price: 40,
      },
    ],
  },
  {
    name: "Naomi Adebayo",
    description:
      "I dust rooms, clean kitchens and bathrooms, and tackle carpet stains and deep cleaning.",
    email: "clean-rooms@example.com",
    phone: "519-555-0145",
    city: "Edmonton",
    province: "Alberta",
    serviceAreas: ["Edmonton"],
    services: [
      {
        subcategorySlug: "house-cleaning",
        specializations: ["Dusting", "Kitchen cleaning", "Bathroom cleaning"],
        pricingType: "hourly",
        price: 55,
      },
      {
        subcategorySlug: "carpet-cleaning",
        specializations: ["Carpet stain treatment", "Deep carpet cleaning"],
        pricingType: "fixed",
        price: 110,
        supportedTaskSizes: ["small", "medium"],
      },
    ],
  },
  {
    name: "Adrian Popescu",
    description:
      "I wash windows on the inside and outside, removing smudges and buildup from the glass.",
    email: "bright-glass@example.com",
    phone: "519-555-0146",
    city: "Kitchener",
    province: "Ontario",
    serviceAreas: ["Kitchener"],
    services: [
      {
        subcategorySlug: "window-cleaning",
        specializations: ["Interior windows", "Exterior windows"],
        pricingType: "per_visit",
        price: 85,
        supportedTaskSizes: ["small", "medium"],
      },
    ],
  },
  {
    name: "Meera Joshi",
    description:
      "I handle seasonal wheel changes at your location when your tires are already on rims.",
    email: "tire-crew@example.com",
    phone: "519-555-0147",
    city: "Vancouver",
    province: "British Columbia",
    serviceAreas: ["Vancouver"],
    services: [
      {
        subcategorySlug: "seasonal-tire-change",
        specializations: ["On-rim tire swaps", "Seasonal wheel changes"],
        pricingType: "fixed",
        price: 100,
        supportedTaskSizes: ["medium", "large"],
      },
    ],
  },
  {
    name: "Darius Blake",
    description:
      "I move bulky furniture and load packed boxes for households in Surrey.",
    email: "move-works@example.com",
    phone: "519-555-0148",
    city: "Surrey",
    province: "British Columbia",
    serviceAreas: ["Surrey", "Burnaby"],
    services: [
      {
        subcategorySlug: "moving-assistance",
        specializations: ["Furniture moving", "Loading boxes"],
        pricingType: "hourly",
        price: 60,
        supportedTaskSizes: ["small"],
      },
    ],
  },
  {
    name: "Camila Rojas",
    description:
      "I build desks, bed frames and other flat-pack furniture right in the room where you plan to use them.",
    email: "assembly-crew@example.com",
    phone: "519-555-0149",
    city: "Cambridge",
    province: "Ontario",
    serviceAreas: ["Cambridge", "Kitchener", "Waterloo"],
    services: [
      {
        subcategorySlug: "furniture-assembly",
        specializations: [
          "Flat-pack furniture",
          "Desk assembly",
          "Bed assembly",
        ],
        pricingType: "fixed",
        price: 90,
        supportedTaskSizes: ["small", "medium", "large"],
      },
    ],
  },
  {
    name: "Elias Khoury",
    description:
      "I help clear out crowded rooms by removing old furniture and other unwanted household items.",
    email: "junk-assist@example.com",
    phone: "519-555-0150",
    city: "Kitchener",
    province: "Ontario",
    serviceAreas: ["Kitchener", "Waterloo"],
    services: [
      {
        subcategorySlug: "junk-removal",
        specializations: ["Household clutter removal", "Old furniture removal"],
        pricingType: "per_visit",
        price: 115,
        supportedTaskSizes: ["small", "medium"],
      },
    ],
  },
];
