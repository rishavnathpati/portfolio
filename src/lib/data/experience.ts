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
      "On a small team, built and maintained much of Convai's Unity SDK for talking game characters: real-time voice over WebRTC, interruption and turn-taking, lip sync timing, group conversations, and transcripts.",
      'Designed prompt and memory workflows to keep character behavior consistent across sessions.',
      'Integrated gRPC services and instrumented them for latency, errors, and reliability.',
      'Cut false interruptions caused by speaker echo, and made push-to-talk on native platforms send the last captured audio before it releases (SDK 4.6.1).',
      'Built editor tooling and debugging UIs, including the Unity port of the Scene Auto Tagger (SDK 4.6.1), Convai Home (5.0), and the move of the SDK\'s agent tools to Unity CLI MCP.',
      'Profiled and optimized runtime performance for Quest-class hardware.',
      'Reviewed code and mentored junior developers on Unity patterns and system design.',
    ],
  },
  {
    title: 'Freelance Game Developer',
    company: 'Self-employed',
    location: 'Vellore, Tamil Nadu',
    period: 'November 2021 – April 2022',
    description: [
      'Shipped mobile games for iOS and Android from prototype to release.',
      'Implemented rendering and performance improvements for stable frame rates on mobile.',
      'Built custom Unity tools and plugins to speed up content iteration.',
    ],
  },
  {
    title: 'Game Developer',
    company: 'IDZ Digital Private Limited',
    location: 'Mumbai, Maharashtra',
    period: 'May 2021 – November 2021',
    description: [
      'Built gameplay mechanics and UI systems for several prototypes.',
      'Optimized asset workflows and loading times for mobile builds.',
      'Worked with artists and designers to integrate visuals and VFX.',
    ],
  },
];

export const education: EducationItem[] = [
  {
    degree: 'Master of Computer Applications',
    institution: 'Vellore Institute of Technology',
    location: 'Vellore, Tamil Nadu, India',
    period: '2022 – 2024',
    description: 'Coursework in AI and computer vision. Published research on hand gesture recognition.',
  },
  {
    degree: 'Bachelor of Science in Computer Science',
    institution: 'Ramakrishna Mission Residential College',
    location: 'Kolkata, West Bengal, India',
    period: '2018 – 2021',
    description:
      'Coursework in theoretical computer science, mathematics, and machine learning. Published research on brain tumor segmentation.',
  },
  {
    degree: 'School Level Courses',
    institution: 'Julien Day School',
    location: 'Kalyani, West Bengal, India',
    period: 'Until 2018',
    description:
      "School Captain from 2017 to 2018. Coursework in computer science, mathematics, and physics. Built the school's first student management system.",
  },
];
