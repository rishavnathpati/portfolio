// The home page and the freelance page share the same examples.
export const services: { title: string; description: string }[] = [
  {
    title: 'Unity projects',
    description:
      'If adding a new character means changing half the scripts in your scene, I can help you untangle that code and make the next one easier to add.',
  },
  {
    title: 'Characters you can talk to',
    description:
      'I can connect a language model to your game and get a character to listen, reply and act on what the player says.',
  },
  {
    title: 'Real-time audio and networking',
    description:
      "I connect Unity to services over gRPC and WebRTC. If there's a long pause between you asking a question and the character replying, I can help find out where that time goes.",
  },
  {
    title: 'VR on Quest',
    description:
      'I build interactions around how you move, where you look and what you reach for. I also check how well the scene runs on the headset.',
  },
  {
    title: 'SDKs and editor tools',
    description:
      'I design APIs for developers and build tools in the Unity Editor so the rest of the team can set things up and try them out without editing scripts.',
  },
];

export const steps: { title: string; description: string }[] = [
  {
    title: 'Show me what you have',
    description:
      "A short recording is useful if you already have a build. If it's still an idea, tell me what you'd like someone to be able to do.",
  },
  {
    title: 'Agree on the scope',
    description:
      "We decide what needs to work, which devices to support and how fast it needs to run. I'll send you a technical plan and a timeline.",
  },
  {
    title: 'Try it early',
    description:
      "I get one complete interaction working first. For a voice project, that could be a conversation with one character that you can interrupt halfway through.",
  },
  {
    title: 'Get it ready to ship',
    description:
      "I'll send you builds as I go so you can try the changes. You get the source code and documentation, and I help with the launch.",
  },
];

export const faqs: { question: string; answer: string }[] = [
  {
    question: 'Can you work on a Unity project we already have?',
    answer:
      "Yes. I can add a feature to your existing project or work on a part of it that's getting difficult to change.",
  },
  {
    question: 'We already have a chatbot. Can you bring it into Unity?',
    answer:
      "Yes. I'd start with how you send and receive messages today. We can use that for text chat, add two-way voice and connect the replies to actions in the scene.",
  },
  {
    question: 'It runs fine in the Editor but slows down on the device. Can you help?',
    answer:
      "Yes. I'd profile a build on the device first. That tells us whether to look at the scripts, the number of things we're drawing each frame or how often Unity has to clean up unused memory.",
  },
  {
    question: 'Will you document how it works?',
    answer:
      "You'll get the source code with comments, notes on how the pieces fit together and a guide to setting it up in your own project.",
  },
];
