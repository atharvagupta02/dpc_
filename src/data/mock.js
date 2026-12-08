// Temporary data. In the backend step we replace these with Supabase queries.
export const DEMO_USERS = [
  { email: "parent@dpc.com", password: "parent123", role: "parent", name: "Atharv Gupta", title: "Pet Parent" },
  { email: "doctor@dpc.com", password: "doctor123", role: "vet", name: "Dr. Rohan Mehta", title: "Veterinary Surgeon" },
  { email: "admin@dpc.com", password: "admin123", role: "admin", name: "DPC Admin", title: "Administrator" },
];

export const ROLE_HOME = { parent: "/parent", vet: "/vet", admin: "/admin" };

export const pets = [
  { id: 1, name: "Buddy", type: "Dog", age: "3 Years", status: "Healthy", emoji: "🐶" },
  { id: 2, name: "Mia", type: "Cat", age: "1.5 Years", status: "Vaccination Due", emoji: "🐱" },
];

export const upcoming = { doctor: "Dr. Rohan Mehta", role: "Veterinary Surgeon", date: "Fri, 15 Nov 2026", time: "04:00 PM" };

export const prescriptions = [
  { id: 1, title: "Buddy – Skin Allergy Treatment", doctor: "Dr. Rohan Mehta", date: "08 Nov 2026" },
  { id: 2, title: "Mia – Digestive Care", doctor: "Dr. Priya Sharma", date: "02 Nov 2026" },
];

export const vetAppointments = [
  { id: 1, pet: "Buddy (Dog)", owner: "Atharv Gupta", type: "Video", time: "04:00 PM" },
  { id: 2, pet: "Mia (Cat)", owner: "Atharv Gupta", type: "Audio", time: "05:30 PM" },
  { id: 3, pet: "Coco (Parrot)", owner: "Neha Singh", type: "Text", time: "06:15 PM" },
];

export const adminUsers = [
  { id: 1, name: "Atharv Gupta", role: "Pet Parent", status: "Active" },
  { id: 2, name: "Dr. Rohan Mehta", role: "Veterinarian", status: "Active" },
  { id: 3, name: "Dr. Priya Sharma", role: "Veterinarian", status: "Pending approval" },
];
