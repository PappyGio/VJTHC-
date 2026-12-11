import type { GameId } from "../data/content";
export type Question = { prompt: string; options: string[]; answer: number; explain: string };

export const questionSets: Record<GameId,Question[]> = {
  destination: [
    {prompt:"A first-time visitor wants to learn about Cebu's Spanish colonial history. Which stop is the strongest starting point?",options:["A shopping mall","Fort San Pedro","A beach club","A modern cinema"],answer:1,explain:"Fort San Pedro is a major heritage site connected with Cebu's Spanish colonial past."},
    {prompt:"A family asks for a nature-focused day outside the city. Which recommendation fits best?",options:["A mountain or eco-park visit","A business district walk","An indoor arcade only","A convention hall"],answer:0,explain:"A nature-based attraction best matches the family's interest in outdoor experiences."},
    {prompt:"Before confirming a tour, what should a responsible tour planner check first?",options:["Only the souvenir shops","Travel time, operating hours, and visitor needs","The guide's favorite stop","The longest possible route"],answer:1,explain:"A realistic itinerary considers travel time, opening hours, accessibility, and guest needs."}
  ],
  frontdesk: [
    {prompt:"A guest arrives before the official check-in time. What is the best first response?",options:["Tell them to wait outside","Politely check room availability and offer luggage storage","Ignore the guest","Promise a room without checking"],answer:1,explain:"Acknowledge the guest, check availability, and offer a practical alternative such as luggage storage."},
    {prompt:"A guest reports that the air-conditioning is not working. What should you do?",options:["Blame housekeeping","Listen, apologize, record the concern, and coordinate a fix","Ask them to repair it","Wait until checkout"],answer:1,explain:"Professional service means listening, taking ownership, and coordinating a timely solution."},
    {prompt:"A visitor asks for directions to a nearby attraction. What makes your answer useful?",options:["Give a vague direction","Share a clear route and confirm if they need transport help","Point without speaking","Recommend an unrelated place"],answer:1,explain:"Clear directions and a quick check about transport needs make assistance more helpful."}
  ],
  foodtrail: [
    {prompt:"Which Cebu delicacy is traditionally associated with Liloan?",options:["Rosquillos","Piaya","Pastillas de leche","Buko pie"],answer:0,explain:"Rosquillos are a well-known ring-shaped biscuit associated with Liloan, Cebu."},
    {prompt:"When presenting a local dish to tourists, what should a guide include?",options:["Only the price","Its local context, ingredients, and respectful cultural background","An invented origin story","A ranking of the best eaters"],answer:1,explain:"Food interpretation is stronger when it shares accurate context and respects local knowledge."},
    {prompt:"A guest has a food allergy. What is the responsible action?",options:["Guess the ingredients","Tell them to try a small bite","Confirm ingredients with the food provider before recommending","Ignore the concern"],answer:2,explain:"Never guess. Verify ingredients and possible cross-contact with the food provider."}
  ]
};
