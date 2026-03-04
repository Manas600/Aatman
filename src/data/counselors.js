export const counselors = [
  {
    id: 1,
    name: "Dr. Priya Sharma",
    image: "/src/assets/priya-sharma.jpg",
    credentials: "Ph.D. in Educational Psychology, Certified Career Counsellor",
    description:
      "Helping you plan your future and providing guidance in your academic journey.",
    availability: {
      // 0 = Sunday, 1 = Monday, etc.
      2: ["10:00", "11:00", "14:00", "15:00"], // Tuesday
      3: ["09:00", "10:00", "11:00", "13:00", "14:00"], // Wednesday
      4: ["10:00", "11:00", "12:00", "15:00", "16:00"], // Thursday
    },
  },
  {
    id: 2,
    name: "Mr. Rohan Verma",
    image: "/src/assets/rohan-verma.jpg", // Add another image
    credentials: "M.A. in Clinical Psychology",
    description:
      "Providing a safe space to discuss your thoughts and feelings, and work through challenges.",
    availability: {
      1: ["17:00", "18:00", "19:00"], // Monday
      3: ["16:00", "17:00", "18:00", "19:00"], // Wednesday
      5: ["15:00", "16:00", "17:00"], // Friday
    },
  },
  // Add more counselors as needed
];
