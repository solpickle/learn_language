export const lessons = [
  {day:1, title:"Your first conversation", href:"./day-1/", key:"learn-kannada-day-1-v1"},
  {day:2, title:"Want or don't want", href:"./day-2/", key:"learn-kannada-day-2-v1"},
  {day:3, title:"Price and quantity", href:"./day-3/", key:"learn-kannada-day-3-v1"},
  {day:4, title:"Directions, auto, and bus", href:"./day-4/", key:"learn-kannada-day-4-v1"},
  {day:5, title:"Everyday conversations", href:"./day-5/", key:"learn-kannada-day-5-v2"}
];

export function getLessonProgress(readStorage) {
  const completed = new Set();
  for (const lesson of lessons) {
    try {
      const saved = readStorage(lesson.key);
      if (!saved) continue;
      const progress = JSON.parse(saved);
      if (progress && progress.completed === true) completed.add(lesson.day);
    } catch { /* Missing, malformed, or unavailable browser storage means no claimed completion. */ }
  }
  const nextLesson = lessons.find(lesson => !completed.has(lesson.day)) || null;
  return {completedCount:completed.size, total:lessons.length, nextLesson, allComplete:completed.size === lessons.length, completedDays:completed};
}

export const quickPhrase = {
  id:"slowly",
  kannada:"ದಯವಿಟ್ಟು ನಿಧಾನವಾಗಿ ಮಾತಾಡಿ",
  roman:"Dayavittu nidhaanavaagi maataadi",
  english:"Please speak slowly",
  audio:"./day-1/audio/slowly.mp3"
};
