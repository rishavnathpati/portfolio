export interface ExperienceItem {
  title: string;
  company: string;
  location: string;
  period: string;
  // The first line is also the summary shown on the home page.
  description: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  description: string;
}

export const experience: ExperienceItem[] = [
  {
    title: 'Interactive Media Developer',
    company: 'Convai',
    location: 'San Jose, California',
    period: 'July 2022 – Present',
    description: [
      "I work on a small team building Convai's Unity SDK. I wrote much of the code for voice, lip sync and interruptions, and built the original WebGL integration.",
      "When you let go of the push-to-talk button, the last bit of audio can still be on its way out. In 4.6.1 I changed how we end a turn on native platforms so we wait for that audio. I also worked on stopping characters from interrupting themselves on speaker.",
      "In 5.0 we made it possible to join a conversation with two to four characters in the Windows preview. I built most of the Unity side of that and rewrote the transcript API. I've also worked on prompts and what characters remember between conversations.",
      "I built Convai Home and brought the Scene Auto Tagger to Unity so you can show a character what's in a scene without describing every object yourself. I also moved our tools for AI coding agents to Unity CLI MCP.",
      "I integrated gRPC services and worked on the move to WebRTC. I added tools to track delays and errors, and profiled and optimised the SDK on Quest.",
      'I review code and mentor junior developers on the team.',
    ],
  },
  {
    title: 'Freelance Game Developer',
    company: 'Self-employed',
    location: 'Vellore, Tamil Nadu',
    period: 'November 2021 – April 2022',
    description: [
      'I took mobile games from the first playable prototype all the way to release on iOS and Android.',
      'I worked on keeping the frame rate steady on phones and wrote Unity tools and plugins so we could try out changes to the game faster.',
    ],
  },
  {
    title: 'Game Developer',
    company: 'IDZ Digital Private Limited',
    location: 'Mumbai, Maharashtra',
    period: 'May 2021 – November 2021',
    description: [
      'I built the gameplay and menus for several mobile game prototypes and worked with the artists and designers to get their work into the game.',
      'I made it easier to bring the art and visual effects into Unity and cut down on loading times on mobile.',
    ],
  },
];

export const education: EducationItem[] = [
  {
    degree: 'Master of Computer Applications',
    institution: 'Vellore Institute of Technology',
    location: 'Vellore, Tamil Nadu, India',
    period: '2022 – 2024',
    description:
      'I studied AI and computer vision and published research on hand gesture recognition. I also built a Python app that let me control the mouse with my hand in front of a webcam.',
  },
  {
    degree: 'Bachelor of Science in Computer Science',
    institution: 'Ramakrishna Mission Residential College',
    location: 'Kolkata, West Bengal, India',
    period: '2018 – 2021',
    description:
      'I studied theoretical computer science, maths and machine learning. I published research on identifying the boundaries of brain tumours in medical images.',
  },
  {
    degree: 'School',
    institution: 'Julien Day School',
    location: 'Kalyani, West Bengal, India',
    period: 'Until 2018',
    description:
      "I built my school's first student management system. I studied computer science, maths and physics, and was School Captain from 2017 to 2018.",
  },
];
