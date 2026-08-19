// ============================================
// BIRTHDAY DATA
// ============================================

export const birthdayData = {
  name: "Poonam",
  age: 21,

  // ─── SCENE 1: INTRO ───
  intro: {
    subtitle: "A very important conversation",
    greeting: "Oyy madam 😭",
    message: "Chala na tumch birthday celebrate karaychy 🎂",
    buttonText: "Kss krnaares? 👀",
  },

  // ─── SCENE 2: CONVERSATION ───
  conversation: [
    { text: "Kss krnaares? 👀", fromHer: true },
    { text: "Hehe thamba 😂", fromHer: false },
    { text: "Sagla ekdam sangitla tar surprise kasla?", fromHer: false },
    { text: "First ek important question aahe...", fromHer: false },
  ],

  // ─── SCENE 3: CAKE OPTIONS ───
  cakeQuestion: "Birthday girl, konta cake pahije? 🎂",
  cakeSubtext: "Choose carefully... this is very important.",
  cakes: [
    { id: "chocolate", name: "Chocolate", emoji: "🍫", description: "Classic chocolate cake" },
    { id: "vanilla", name: "Vanilla", emoji: "🍦", description: "Soft vanilla cake" },
    { id: "strawberry", name: "Strawberry", emoji: "🍓", description: "Sweet strawberry cake" },
    { id: "butterscotch", name: "Butterscotch", emoji: "🍯", description: "Caramel butterscotch cake" },
    { id: "cheesecake", name: "Cheesecake", emoji: "🧀", description: "Creamy cheesecake" },
    { id: "karela", name: "Bitter Gourd", emoji: "karela", description: "Because why not 😂" },
  ],

  // ─── BIRTHDAY MESSAGE (the personal letter) ───
  birthdayMessage: `Happy 21st Birthday, Poonam ✨

You know what is funny? We have never met in person. We have not even been on a call. No voice notes, no calls, nothing. Just daily texts, snaps, and sharing reels back and forth at late hours when everyone else is asleep.

And somehow, you became such an important friend to me.

Some people just click naturally. Even through screens and miles apart, our friendship just works over silly reels and deep 2 AM conversations.

Also, I have to say this.

While making your sketch, I genuinely kept thinking how beautiful you are. Those eyes, your smile, and your silky hair. Every detail I tried to draw just reminded me how effortlessly pretty you look.

Okay, stop blushing now. I know you are probably smiling right now reading this.

On a serious note, I really admire you. The way you carry yourself, how you handle everything, and how you keep moving forward. I just want to see you growing and reaching newer heights in life.

I pray to Mahadev from the bottom of my heart that you achieve whatever you have ever wished for and whatever is right for you. May you always stay happy, healthy, and smiling.

21 looks amazing on you, madam.

Here is to another year of late night reels, snapchat streaks, endless chats, and our unique friendship.

Happy Birthday ❤️
Your best friend`,

  // ─── MEMORIES (Polaroid photos + timeline) ───
  memories: [
    {
      id: 1,
      title: "The Beginning",
      caption: "When two strangers became best friends",
      description: "The first chat that started it all",
      image: null,
    },
    {
      id: 2,
      title: "The Daily Reels",
      caption: "Our official language of friendship",
      description: "Keeping Instagram active every day",
      image: null,
    },
    {
      id: 3,
      title: "The Snap Streaks",
      caption: "Snapchat would feel empty without us",
      description: "Streaks that never break",
      image: null,
    },
    {
      id: 4,
      title: "The Late Night Talks",
      caption: "2 AM conversations over sleep",
      description: "When the most honest talks happen",
      image: null,
    },
    {
      id: 5,
      title: "The Sketch",
      caption: "Capturing those beautiful eyes ✨",
      description: "Drawing someone and realizing how pretty they are",
      image: null,
    },
    {
      id: 6,
      title: "Today",
      caption: "21 and going strong ❤️",
      description: "Real friendship does not depend on distance",
      image: null,
    },
  ],

  // ─── THINGS THAT REMIND ME OF YOU ───
  thingsAboutYou: [
    {
      category: "A Song",
      icon: "🎵",
      answer: "That reel audio",
      reason: "Every time that track plays, I instantly think of you.",
    },
    {
      category: "A Food",
      icon: "🍕",
      answer: "Your story food posts",
      reason: "Because every time you post food, it makes me crave it too.",
    },
    {
      category: "A Colour",
      icon: "🎨",
      answer: "Warm sunset orange",
      reason: "Warm, calm, and beautiful. Just like your vibe.",
    },
    {
      category: "A Word",
      icon: "💬",
      answer: "Pagal",
      reason: "Because we have never had a completely serious conversation.",
    },
    {
      category: "A Place",
      icon: "📍",
      answer: "Snapchat",
      reason: "Our regular hangout spot every day.",
    },
    {
      category: "A Reel",
      icon: "📱",
      answer: "Every funny reel",
      reason: "Whenever I see something funny, my first thought is to send it to you.",
    },
    {
      category: "A Memory",
      icon: "✨",
      answer: "Drawing your sketch",
      reason: "Looking closely at your eyes and hair, thinking how genuinely pretty you are.",
    },
  ],

  // ─── BESTIE QUIZ ───
  quiz: [
    {
      question: "What are we most likely doing right now?",
      options: [
        "Having a serious philosophical discussion",
        "Planning our daily routine",
        "Sending each other reels",
        "Being complete idiots on Snapchat",
      ],
      correctIndex: 3,
      responses: {
        correct: "Obviously 😂 What else would we be doing?",
        wrong: "Haha nice try, but we both know what we actually do 😂",
      },
    },
    {
      question: "Have we ever talked on a phone call?",
      options: [
        "Yes, every single day",
        "Once or twice",
        "No, but planned many times",
        "Never, and yet we are closest friends 😂",
      ],
      correctIndex: 3,
      responses: {
        correct: "Exactly. Who needs calls when we have endless chats and reels? 😂",
        wrong: "Zero calls, and still best friends. That is just us.",
      },
    },
    {
      question: "What did I notice while drawing your sketch?",
      options: [
        "That sketching takes time",
        "That your eyes are genuinely beautiful",
        "That your hair looks so soft and silky",
        "All of the above, you looked stunning",
      ],
      correctIndex: 3,
      responses: {
        correct: "Yes, all of it. You are genuinely so pretty ✨",
        wrong: "The answer is all of it. Eyes, lips, hair, everything.",
      },
    },
    {
      question: "What is our main way of staying in touch?",
      options: [
        "Formal phone calls",
        "Work emails",
        "Letters by post",
        "Reels and Snapchat every single day",
      ],
      correctIndex: 3,
      responses: {
        correct: "Our daily routine never fails 😂",
        wrong: "Reels and snaps, always.",
      },
    },
    {
      question: "What do I pray to Mahadev for you?",
      options: [
        "That you stop sending reels at 3 AM",
        "That we finally meet one day",
        "That you achieve everything you desire and stay happy always",
        "That you reply within two seconds",
      ],
      correctIndex: 2,
      responses: {
        correct: "Har Har Mahadev 🙏 You deserve all the happiness in the world ❤️",
        wrong: "I pray you achieve all your dreams and always stay blessed 🙏❤️",
      },
    },
  ],

  // ─── GIFTS ───
  gifts: [
    {
      id: 1,
      color: "#C98282",
      ribbonColor: "#B76E79",
      title: "A Promise",
      content: "One day we will finally meet in person, and it will be the most fun and memorable day. 🤝❤️",
    },
    {
      id: 2,
      color: "#C6A15B",
      ribbonColor: "#A88B45",
      title: "Your Sketch",
      content: "Drawing your face made me realize even more how lovely your features and eyes are. 🎨✨",
    },
    {
      id: 3,
      color: "#8B7068",
      ribbonColor: "#5D4540",
      title: "Unlimited Reels Pass 📱",
      content: "Valid for endless reels and memes at any hour, forever. 😂",
    },
    {
      id: 4,
      color: "#F4D3BD",
      ribbonColor: "#C98282",
      title: "A Birthday Wish",
      content: "A little digital surprise made especially for you on your 21st. Hope it brought a smile to your face today. ❤️",
    },
  ],

  // ─── OPEN WHEN LETTERS ───
  openWhen: [
    {
      label: "Open when you're sad",
      emoji: "😢",
      message: "Hey, whatever is on your mind, it will get better. You are strong and capable. Mahadev is with you, and remember your best friend is always just a message away. 🙏❤️",
    },
    {
      label: "Open when you miss me",
      emoji: "🥺",
      message: "I miss you too. Even though we have not met yet, you are always in my thoughts. Just send me a reel, it is our way of saying hi. ❤️",
    },
    {
      label: "Open when you're bored",
      emoji: "😑",
      message: "Check our chat history or send me a fresh batch of reels. I will probably reply right away like always. 😂📱",
    },
    {
      label: "Open when you're angry at me",
      emoji: "😤",
      message: "I am really sorry if I did something silly. You know I never mean to upset you. Please forgive me, okay? 🥺",
    },
    {
      label: "Open when you need a laugh",
      emoji: "😂",
      message: "Just think about how we have been best friends for so long without ever speaking on a call. Our dynamic is truly one of a kind. 😂❤️",
    },
    {
      label: "Open when you want to remember today",
      emoji: "🎂",
      message: "Today is a reminder that no matter the distance, you have someone who truly values your presence in their life and wishes you the absolute best. Happy Birthday, Poonam. 🎂❤️",
    },
  ],

  // ─── EASTER EGG ───
  easterEgg: {
    triggerText: "Don't click this.",
    revealText: "I knew you would click it 😂",
    hiddenMessage: "Here is a little secret. While drawing your sketch, I genuinely kept admiring how pretty your eyes are. Hope your 21st year brings you everything wonderful. 🙈✨",
  },

  // ─── FINAL MESSAGE ───
  finalMessage: `We have never met in person, and we have not even been on a call.

Yet somehow, you have become one of my favorite people to talk to every single day.

I really wanted to give you a warm birthday surprise that feels personal and meaningful.

You deserve to know how much you are appreciated.

I pray to Mahadev that this year brings you success, good health, and immense happiness. May you reach every height you aim for while staying the wonderful person you are.

And one day, when we finally meet, it will definitely be a great memory to look forward to.

Happy 21st Birthday, Poonam.

Stay happy, keep smiling, and have the most amazing day ahead. ❤️`,
};
