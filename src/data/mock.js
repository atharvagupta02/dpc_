// Demo data for the frontend prototype. Replace with secure backend data before production.
export const DEMO_USERS = [
  {
    email: "parent@dpc.com",
    password: "parent123",
    role: "parent",
    name: "Atharv Gupta",
    title: "Pet Parent",
  },
  {
    email: "admin@dpc.com",
    password: "admin123",
    role: "admin",
    name: "DPC Admin",
    title: "Administrator",
  },
];

export const ROLE_HOME = { parent: "/parent", admin: "/admin" };

export const pets = [
  {
    id: 1,
    name: "Buddy",
    type: "Dog",
    age: "3 Years",
    status: "Healthy",
    emoji: "🐶",
  },
  {
    id: 2,
    name: "Mia",
    type: "Cat",
    age: "1.5 Years",
    status: "Vaccination Due",
    emoji: "🐱",
  },
];

export const upcoming = {
  doctor: "Dr. Rohan Mehta",
  role: "Veterinary Surgeon",
  date: "Fri, 15 Nov 2026",
  time: "04:00 PM",
};

export const prescriptions = [
  {
    id: 1,
    title: "Buddy – Skin Allergy Treatment",
    doctor: "Dr. Rohan Mehta",
    date: "08 Nov 2026",
  },
  {
    id: 2,
    title: "Mia – Digestive Care",
    doctor: "Dr. Priya Sharma",
    date: "02 Nov 2026",
  },
];

export const adminUsers = [
  { id: 1, name: "Atharv Gupta", role: "Pet Parent", status: "Active" },
  { id: 2, name: "Neha Singh", role: "Pet Parent", status: "Active" },
  {
    id: 3,
    name: "Rahul Verma",
    role: "Pet Parent",
    status: "Pending verification",
  },
];
