// src/utils/taskData.jsx

export const priorityTasks = [
  { text: "Riding a bike", category: "Daily Eco Habits", key: "eco" },
  { text: "Donating clothes", category: "Daily Eco Habits", key: "eco" },
  { text: "Recycling plastic", category: "Daily Eco Habits", key: "eco" },
  { text: "Planting a tree", category: "Daily Eco Habits", key: "eco" },
  { text: "Using public transport", category: "Daily Eco Habits", key: "eco" },
];

export const taskCategories = [
  {
    name: "Daily Eco Habits",
    key: "eco",
    tasks: [
      "Bring a reusable water bottle",
      "Use a reusable coffee cup",
      "Turn off lights when leaving a room",
      "Unplug devices not in use",
      "Take a shorter shower under 5 min",
      "Walk, bike, or use public transport instead of driving",
      "Skip the elevator — take the stairs",
      "Avoid single-use plastic (e.g., straws, cutlery, bags)",
      "Sort and recycle household waste",
      "Open windows instead of using AC",
      "Repair a torn piece of clothing",
      "Refill or reuse a cleaning bottle",
      "Pick up litter on your street",
      "Refill your soap/shampoo instead of buying new bottles",
      "Use solid soap or shampoo bars instead of bottled ones",
    ],
  },
  {
    name: "Sustainable Living",
    key: "sustain",
    tasks: [
      "Avoid food waste — use leftovers creatively",
      "Buy local produce",
      "Compost food scraps",
      "Bring your own shopping bag",
      "Refuse unnecessary receipts or packaging",
      "Donate unused clothes or items",
      "Repair something instead of replacing it",
      "Switch one room to LED bulbs",
      "Write down three things you’re grateful for in nature",
      "Swap something (book, clothes, etc.) with a friend",
      "Borrow or lend a tool instead of buying one",
    ],
  },
  {
    name: "Energy Saving",
    key: "energy",
    tasks: [
      "Hang clothes to dry instead of using the dryer",
      "Turn off the tap while brushing teeth",
      "Use energy-efficient bulbs",
      "Check for leaky faucets and fix them",
      "Reduce screen brightness to save power",
      "Collect rainwater for plants",
      "Cook using a lid on pans to save energy",
      "Turn off power strips at night",
      "Set the washing machine to eco mode",
      "Work or study using only natural daylight today",
    ],
  },
  {
    name: "Nature Mindfulness",
    key: "nature",
    tasks: [
      "Plant a tree or indoor plant",
      "Share an eco tip with a friend",
      "Join or volunteer for a green community project",
      "Leave seeds or water for birds",
      "Water your home or garden plants",
      "Sketch or photograph a nature scene",
      "Catalog three plant or animal species you saw today",
      "Take a break outside during lunch and observe local wildlife",
    ],
  },
  {
    name: "Digital Sustainability",
    key: "digital",
    tasks: [
      "Unsubscribe from unused newsletters",
      "Delete unnecessary files/emails",
      "Spend 1 hour tech-free today",
      "Organize your downloads folder",
      "Update your apps instead of buying a new device",
      "Set a green wallpaper/background",
      "Batch reply to messages to save device energy",
    ],
  },
];

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getAllOtherTasks(priority, categories) {
  const prioTexts = new Set(priority.map((t) => t.text));
  const arr = [];
  categories.forEach((cat) => {
    cat.tasks.forEach((task) => {
      if (!prioTexts.has(task)) {
        arr.push({
          text: task,
          category: cat.name,
          key: cat.key,
          points: getRandomInt(5, 20),
          done: false,
          proof: null,
        });
      }
    });
  });
  return arr;
}

function shuffleArr(arr, seed = 1) {
  let a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const randomSeed = Math.sin(seed + i) * 10000;
    const j = Math.floor(
      (randomSeed - Math.floor(randomSeed)) * (i + 1)
    );
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function genTodayYesterdayTasks(priority, categories) {
  const todayTasks = priority.map((t) => ({
    ...t,
    points: getRandomInt(11, 18),
    done: false,
    proof: null,
  }));

  const others = getAllOtherTasks(priority, categories);
  const todaySeed = Number(
    new Date().toISOString().slice(0, 10).replace(/-/g, "")
  );
  const shuffled = shuffleArr(others, todaySeed + 17);
  const yesterdayTasks = shuffled.slice(0, 5).map((t) => ({
    ...t,
    done: false,
    proof: null,
  }));

  return { todayTasks, yesterdayTasks };
}
