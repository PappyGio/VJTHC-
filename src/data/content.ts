export type Section = "Home" | "Timeline" | "Gallery" | "Challenges" | "Games";
export type GameId = "destination" | "frontdesk" | "foodtrail";

export const timeline = [
  { year: "2016", title: "The first gathering", text: "The beginnings of a student-led meeting place for tourism and hospitality ideas.", tag: "The beginning" },
  { year: "2018", title: "Learning beyond the classroom", text: "Students connected classroom lessons with practical experiences, local destinations, and industry stories.", tag: "Learning" },
  { year: "2020", title: "Finding ways to stay connected", text: "A milestone shaped by adaptability, teamwork, and the value of keeping the community connected.", tag: "Resilience" },
  { year: "2023", title: "A wider student community", text: "More voices, activities, and shared experiences helped strengthen the VJTHC community.", tag: "Community" },
  { year: "2026", title: "PAMANA: the 10th milestone", text: "Honoring our roots, reimagining our heritage, and shaping tomorrow through food, culture, fashion, and technology.", tag: "PAMANA" }
];

export const galleryItems = [
  { title: "Opening ceremonies", category: "Milestones", year: "2026", note: "The people and moments that bring the VJTHC community together.", color: "gold", mark: "10" },
  { title: "Food heritage showcase", category: "Food", year: "2026", note: "Local flavors, culinary stories, and student creativity.", color: "red", mark: "FOOD" },
  { title: "Living culture performances", category: "Culture", year: "2025", note: "Traditions shared through movement, music, and storytelling.", color: "blue", mark: "CULTURE" },
  { title: "Creative fashion", category: "Fashion", year: "2025", note: "Wearable ideas inspired by identity, craft, and sustainability.", color: "red", mark: "STYLE" },
  { title: "Tourism technology", category: "Technology", year: "2024", note: "Digital tools and new ways to tell destination stories.", color: "gold", mark: "TECH" },
  { title: "Student teamwork", category: "Milestones", year: "2023", note: "Behind-the-scenes work, friendships, and shared wins.", color: "blue", mark: "TEAM" }
];

export const gameNames: Record<GameId, string> = {
  destination: "Destination Detective",
  frontdesk: "Front Desk: Guest Ready",
  foodtrail: "Cebu Food Trail"
};
