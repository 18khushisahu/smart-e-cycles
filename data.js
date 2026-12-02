// Initial list of CPCB-registered e-waste recycling and collection centers
const INITIAL_FACILITIES = [
  {
    id: 13,
    name: "Bhopal Green E-Waste Recyclers",
    city: "Bhopal",
    address: "Sector H, Govindpura Industrial Area, Bhopal, MP",
    lat: 23.2615,
    lng: 77.4562,
    cpcbId: "CPCB-MP-0029",
    phone: "+91 755 258 4412",
    hours: "9:30 AM - 6:00 PM",
    categories: ["IT & Laptops", "Mobiles", "Batteries", "Bulk / Office"]
  },
  {
    id: 14,
    name: "MP Nagar E-Collection Hub",
    city: "Bhopal",
    address: "Zone II, Maharana Pratap Nagar, Bhopal, MP",
    lat: 23.2313,
    lng: 77.4326,
    cpcbId: "CPCB-MP-0094",
    phone: "+91 755 427 8910",
    hours: "10:00 AM - 6:30 PM",
    categories: ["Mobiles", "IT & Laptops", "Batteries", "Appliances"]
  },
  {
    id: 1,
    name: "E-Parisaraa Collection Center",
    city: "Bengaluru",
    address: "Peenya Industrial Area, Phase II, Bengaluru, Karnataka",
    lat: 13.0285,
    lng: 77.5197,
    cpcbId: "CPCB-KA-0014",
    phone: "+91 80 2836 1234",
    hours: "9:30 AM - 6:00 PM",
    categories: ["IT & Laptops", "Mobiles", "Batteries", "Bulk / Office"]
  },
  {
    id: 2,
    name: "Saahas Zero Waste Drop-off",
    city: "Bengaluru",
    address: "Koramangala 4th Block, Bengaluru, Karnataka",
    lat: 12.9352,
    lng: 77.6245,
    cpcbId: "CPCB-KA-0109",
    phone: "+91 80 4120 9876",
    hours: "9:00 AM - 6:00 PM",
    categories: ["IT & Laptops", "Mobiles", "Appliances"]
  },
  {
    id: 3,
    name: "Malwa E-Waste Recyclers",
    city: "Indore",
    address: "Sector C, Sanwer Road Industrial Area, Indore, MP",
    lat: 22.7675,
    lng: 75.8472,
    cpcbId: "CPCB-MP-0042",
    phone: "+91 731 242 5511",
    hours: "10:00 AM - 6:30 PM",
    categories: ["IT & Laptops", "Mobiles", "Batteries", "Appliances"]
  },
  {
    id: 4,
    name: "Vijay Nagar E-Collection Point",
    city: "Indore",
    address: "Scheme 54, Near Vijay Nagar Square, Indore, MP",
    lat: 22.7533,
    lng: 75.8937,
    cpcbId: "CPCB-MP-0088",
    phone: "+91 731 409 8822",
    hours: "9:30 AM - 6:30 PM",
    categories: ["Mobiles", "Batteries", "Appliances"]
  },
  {
    id: 5,
    name: "Eco Recycling (Ecoreco)",
    city: "Mumbai",
    address: "MIDC Central Road, Andheri East, Mumbai, Maharashtra",
    lat: 19.1197,
    lng: 72.8697,
    cpcbId: "CPCB-MH-0007",
    phone: "+91 22 4005 2951",
    hours: "9:30 AM - 6:00 PM",
    categories: ["IT & Laptops", "Mobiles", "Batteries", "Bulk / Office"]
  },
  {
    id: 6,
    name: "Thane Wagle Estate E-Center",
    city: "Mumbai",
    address: "Road No. 16, Wagle Industrial Estate, Thane West, MH",
    lat: 19.1972,
    lng: 72.9524,
    cpcbId: "CPCB-MH-0154",
    phone: "+91 22 2582 4410",
    hours: "10:00 AM - 6:00 PM",
    categories: ["Appliances", "Batteries", "IT & Laptops"]
  },
  {
    id: 7,
    name: "Attero Recycling Hub",
    city: "Delhi-NCR",
    address: "Block B, Sector 63, Noida, Uttar Pradesh",
    lat: 28.6279,
    lng: 77.3812,
    cpcbId: "CPCB-UP-0019",
    phone: "+91 120 422 9900",
    hours: "9:00 AM - 6:00 PM",
    categories: ["IT & Laptops", "Mobiles", "Batteries", "Bulk / Office"]
  },
  {
    id: 8,
    name: "Karo Sambhav Okhla Center",
    city: "Delhi-NCR",
    address: "Okhla Industrial Estate, Phase III, New Delhi",
    lat: 28.5494,
    lng: 77.2690,
    cpcbId: "CPCB-DL-0073",
    phone: "+91 11 4105 7721",
    hours: "10:00 AM - 5:30 PM",
    categories: ["Mobiles", "IT & Laptops", "Appliances"]
  },
  {
    id: 9,
    name: "Kuldeep E-Waste Disposals",
    city: "Pune",
    address: "Sector 7, Bhosari MIDC, Pimpri-Chinchwad, Pune, MH",
    lat: 18.6298,
    lng: 73.8478,
    cpcbId: "CPCB-MH-0211",
    phone: "+91 20 2712 6630",
    hours: "9:30 AM - 6:00 PM",
    categories: ["IT & Laptops", "Appliances", "Bulk / Office"]
  },
  {
    id: 10,
    name: "SWaCH Kothrud Drop-off",
    city: "Pune",
    address: "Kothrud Depot Road, Pune, Maharashtra",
    lat: 18.5074,
    lng: 73.8077,
    cpcbId: "CPCB-MH-0295",
    phone: "+91 20 2546 3120",
    hours: "9:00 AM - 5:30 PM",
    categories: ["Mobiles", "Batteries", "Appliances"]
  },
  {
    id: 11,
    name: "Earth Sense Recycle",
    city: "Hyderabad",
    address: "Madhapur, HITEC City, Hyderabad, Telangana",
    lat: 17.4486,
    lng: 78.3908,
    cpcbId: "CPCB-TS-0031",
    phone: "+91 40 2311 4500",
    hours: "9:30 AM - 6:30 PM",
    categories: ["IT & Laptops", "Mobiles", "Bulk / Office"]
  },
  {
    id: 12,
    name: "Ramky Enviro E-Waste Unit",
    city: "Hyderabad",
    address: "Jeedimetla Industrial Area, Hyderabad, Telangana",
    lat: 17.5150,
    lng: 78.4483,
    cpcbId: "CPCB-TS-0064",
    phone: "+91 40 2309 7811",
    hours: "9:00 AM - 6:00 PM",
    categories: ["Appliances", "Batteries", "Bulk / Office"]
  }
];

const CITY_VIEWS = {
  "All": [21.15, 79.08, 5],
  "Bhopal": [23.2599, 77.4126, 12],
  "Bengaluru": [12.9716, 77.5946, 11],
  "Indore": [22.7196, 75.8577, 12],
  "Mumbai": [19.15, 72.90, 11],
  "Delhi-NCR": [28.58, 77.32, 11],
  "Pune": [18.56, 73.83, 11],
  "Hyderabad": [17.48, 78.42, 11]
};
