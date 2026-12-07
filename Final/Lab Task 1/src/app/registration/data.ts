export type Course = {
  code: string;
  name: string;
  credits: number;
  prereq: string[];
  enrolled: number;
};

// The logged-in student
export const student = {
  id: "22-47890-2",
  name: "Rojan MD abu Bokor",
  // Courses the student has already PASSED
  completed: ["CSC 1102", "CSC 1203", "MAT 1102"],
};

export const MAX_CREDITS = 17;
export const MAX_SEATS = 40;

// Courses offered this semester
export const initialCourses: Course[] = [
  { code: "CSC 2106", name: "Data Structure", credits: 3, prereq: ["CSC 1102"], enrolled: 38 },
  { code: "CSC 2107", name: "Data Structure Lab", credits: 1, prereq: ["CSC 1102"], enrolled: 25 },
  { code: "CSC 1205", name: "Object Oriented Programming 1", credits: 3, prereq: ["CSC 1102"], enrolled: 40 },
  { code: "CSC 2209", name: "Computer Organization", credits: 3, prereq: ["CSC 1203"], enrolled: 39 },
  { code: "MAT 2101", name: "Discrete Mathematics", credits: 3, prereq: ["MAT 1102"], enrolled: 20 },
  { code: "CSC 2211", name: "Algorithms", credits: 3, prereq: ["CSC 2106"], enrolled: 30 },
  { code: "CSC 3115", name: "Database Management System", credits: 3, prereq: ["CSC 2106"], enrolled: 22 },
  { code: "CSC 4182", name: "Advanced Web Technology", credits: 3, prereq: ["CSC 3115"], enrolled: 40 },
  { code: "ENG 2101", name: "English Writing Skills", credits: 3, prereq: [], enrolled: 35 },
  { code: "PHY 1101", name: "Physics 1", credits: 3, prereq: [], enrolled: 12 },
  { code: "BAE 2101", name: "Bangladesh Studies", credits: 2, prereq: [], enrolled: 10 },
];
