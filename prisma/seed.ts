import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Starter batch, generated for you to edit/rewrite in your own voice
// before going live. Feel free to delete, tweak, or add tags.
const affirmations: { text: string; category: string; tags: string[] }[] = [
  // confidence
  { text: "I trust myself to make good decisions.", category: "confidence", tags: ["self-trust"] },
  { text: "I am capable of handling whatever comes my way today.", category: "confidence", tags: ["capability"] },
  { text: "My voice matters and deserves to be heard.", category: "confidence", tags: ["voice"] },
  { text: "I show up as my full self, without apology.", category: "confidence", tags: ["authenticity"] },
  { text: "I have everything I need within me to succeed.", category: "confidence", tags: ["success"] },
  { text: "I am proud of how far I've come.", category: "confidence", tags: ["progress"] },
  { text: "I speak with clarity and confidence.", category: "confidence", tags: ["communication"] },
  { text: "I am worthy of every opportunity in front of me.", category: "confidence", tags: ["worthiness"] },
  { text: "I choose to believe in my own abilities today.", category: "confidence", tags: ["belief"] },
  { text: "I am not afraid to take up space.", category: "confidence", tags: ["boundaries"] },

  // gratitude
  { text: "I am grateful for this new day and its possibilities.", category: "gratitude", tags: ["new-day"] },
  { text: "I appreciate the people who show up for me.", category: "gratitude", tags: ["relationships"] },
  { text: "I notice the small good things around me today.", category: "gratitude", tags: ["mindfulness"] },
  { text: "I am thankful for my body and all it does for me.", category: "gratitude", tags: ["body"] },
  { text: "I find something to be grateful for even on hard days.", category: "gratitude", tags: ["resilience"] },
  { text: "I appreciate how far I've grown this year.", category: "gratitude", tags: ["growth"] },
  { text: "I am thankful for second chances.", category: "gratitude", tags: ["chances"] },
  { text: "I choose gratitude over comparison.", category: "gratitude", tags: ["comparison"] },
  { text: "I am grateful for lessons disguised as setbacks.", category: "gratitude", tags: ["lessons"] },
  { text: "I appreciate the quiet moments as much as the big ones.", category: "gratitude", tags: ["stillness"] },

  // self-love
  { text: "I am worthy of love, especially my own.", category: "self-love", tags: ["worthiness"] },
  { text: "I treat myself with the same kindness I give others.", category: "self-love", tags: ["kindness"] },
  { text: "I forgive myself for past mistakes and keep moving forward.", category: "self-love", tags: ["forgiveness"] },
  { text: "I am enough, exactly as I am right now.", category: "self-love", tags: ["enoughness"] },
  { text: "I honor my needs without guilt.", category: "self-love", tags: ["boundaries"] },
  { text: "I release the need to be perfect.", category: "self-love", tags: ["perfectionism"] },
  { text: "I celebrate my own progress, no matter how small.", category: "self-love", tags: ["progress"] },
  { text: "I am allowed to rest without earning it.", category: "self-love", tags: ["rest"] },
  { text: "I speak to myself gently, even when I fall short.", category: "self-love", tags: ["self-talk"] },
  { text: "I deserve the same compassion I offer everyone else.", category: "self-love", tags: ["compassion"] },

  // motivation
  { text: "I take one small step forward today.", category: "motivation", tags: ["action"] },
  { text: "Progress, not perfection, is my goal.", category: "motivation", tags: ["progress"] },
  { text: "I am building the life I want, one day at a time.", category: "motivation", tags: ["building"] },
  { text: "I turn obstacles into opportunities to grow.", category: "motivation", tags: ["obstacles"] },
  { text: "My effort today plants seeds for tomorrow.", category: "motivation", tags: ["effort"] },
  { text: "I keep going, even when it's slow.", category: "motivation", tags: ["persistence"] },
  { text: "I am disciplined enough to follow through on my goals.", category: "motivation", tags: ["discipline"] },
  { text: "Every challenge I face makes me stronger.", category: "motivation", tags: ["strength"] },
  { text: "I show up for myself, even on hard days.", category: "motivation", tags: ["consistency"] },
  { text: "I am closer to my goals than I was yesterday.", category: "motivation", tags: ["goals"] },

  // peace / calm
  { text: "I breathe in calm and breathe out tension.", category: "peace", tags: ["breath"] },
  { text: "I release what I cannot control.", category: "peace", tags: ["control"] },
  { text: "I am safe in this present moment.", category: "peace", tags: ["presence"] },
  { text: "I allow myself to slow down today.", category: "peace", tags: ["slowness"] },
  { text: "My peace is not dependent on my circumstances.", category: "peace", tags: ["stability"] },
  { text: "I let go of yesterday and welcome today.", category: "peace", tags: ["letting-go"] },
  { text: "I choose calm over chaos.", category: "peace", tags: ["choice"] },
  { text: "I trust that things unfold in their own time.", category: "peace", tags: ["trust"] },
  { text: "I give myself permission to rest.", category: "peace", tags: ["rest"] },
  { text: "I am at peace with what I cannot change today.", category: "peace", tags: ["acceptance"] },

  // resilience
  { text: "I have survived hard days before, and I will again.", category: "resilience", tags: ["survival"] },
  { text: "Setbacks are part of my story, not the end of it.", category: "resilience", tags: ["setbacks"] },
  { text: "I am stronger than the challenges I'm facing.", category: "resilience", tags: ["strength"] },
  { text: "I bend without breaking.", category: "resilience", tags: ["flexibility"] },
  { text: "I keep showing up, even when it's uncomfortable.", category: "resilience", tags: ["showing-up"] },
  { text: "My struggles do not define my worth.", category: "resilience", tags: ["worth"] },
  { text: "I find a way through, even when the path isn't clear.", category: "resilience", tags: ["clarity"] },
  { text: "I am allowed to heal at my own pace.", category: "resilience", tags: ["healing"] },
  { text: "Every hard season has taught me something valuable.", category: "resilience", tags: ["seasons"] },
  { text: "I trust my ability to recover and rebuild.", category: "resilience", tags: ["recovery"] },

  // growth
  { text: "I am always learning and evolving.", category: "growth", tags: ["learning"] },
  { text: "I welcome change as a chance to grow.", category: "growth", tags: ["change"] },
  { text: "I am not the same person I was a year ago, and that's good.", category: "growth", tags: ["evolution"] },
  { text: "I embrace discomfort as part of growth.", category: "growth", tags: ["discomfort"] },
  { text: "I am open to new perspectives today.", category: "growth", tags: ["perspective"] },
  { text: "I give myself room to grow at my own pace.", category: "growth", tags: ["pace"] },
  { text: "Mistakes are proof that I am trying.", category: "growth", tags: ["mistakes"] },
  { text: "I choose curiosity over judgment.", category: "growth", tags: ["curiosity"] },
  { text: "I am becoming the person I want to be.", category: "growth", tags: ["becoming"] },
  { text: "I trust the process of my own growth.", category: "growth", tags: ["trust"] },

  // general
  { text: "Today holds good things for me.", category: "general", tags: ["today"] },
  { text: "I am exactly where I need to be right now.", category: "general", tags: ["presence"] },
  { text: "I choose to focus on what I can control.", category: "general", tags: ["control"] },
  { text: "I am open to receiving good things today.", category: "general", tags: ["openness"] },
  { text: "I approach today with an open heart.", category: "general", tags: ["heart"] },
  { text: "I am doing better than I think I am.", category: "general", tags: ["reassurance"] },
  { text: "I give myself credit for showing up today.", category: "general", tags: ["credit"] },
  { text: "I am allowed to take today one moment at a time.", category: "general", tags: ["pace"] },
  { text: "I choose hope over fear today.", category: "general", tags: ["hope"] },
  { text: "I am grounded, present, and ready for today.", category: "general", tags: ["grounded"] },
];

async function main() {
  console.log(`Seeding ${affirmations.length} affirmations...`);

  for (const a of affirmations) {
    await prisma.affirmation.create({ data: a });
  }

  console.log("Done seeding.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
