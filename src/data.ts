import { Challenge, TimelineStep, FAQItem } from "./types";

export const challengesData: Challenge[] = [
  {
    id: "01",
    title: "Develop an AI-driven solution to dynamically control traffic signals based on live camera feeds and vehicle density.",
    description: "Develop an AI-driven solution to dynamically control traffic signals based on live camera feeds and vehicle density.",
    image: "https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&q=80&w=340&h=190",
  },
  {
    id: "02",
    title: "Create a web or mobile application that integrates wearable data to provide health insights and medication reminders.",
    description: "Create a web or mobile application that integrates wearable data to provide health insights and medication reminders.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=340&h=190",
  },
  {
    id: "03",
    title: "Build an NLP-based tool to scan long legal contracts and output simplified summaries with key clauses and deadlines.",
    description: "Build an NLP-based tool to scan long legal contracts and output simplified summaries with key clauses and deadlines.",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=340&h=190",
  },
  {
    id: "04",
    title: "Design a predictive model using remote sensing data and live hydrology feeds to forecast and alert flood risks in urban zones.",
    description: "Design a predictive model using remote sensing data and live hydrology feeds to forecast and alert flood risks in urban zones.",
    image: "https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?auto=format&fit=crop&q=80&w=340&h=190",
  },
  {
    id: "05",
    title: "Create a decentralized platform that allows institutions to issue and verify digital certificates securely.",
    description: "Create a decentralized platform that allows institutions to issue and verify digital certificates securely.",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=340&h=190",
  },
  {
    id: "06",
    title: "Design a prototype that enables prospective students to explore university campuses remotely with immersive visuals.",
    description: "Design a prototype that enables prospective students to explore university campuses remotely with immersive visuals.",
    image: "https://images.unsplash.com/photo-1473177104440-ffee2f376098?auto=format&fit=crop&q=80&w=340&h=190",
  },
  {
    id: "07",
    title: "Build a machine-learning system that classifies waste into biodegradable, recyclable, and hazardous categories using a live camera feed.",
    description: "Build a machine-learning system that classifies waste into biodegradable, recyclable, and hazardous categories using a live camera feed.",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=340&h=190",
    hasButton: true,
  },
  {
    id: "08",
    title: "Develop a communication app that uses peer-to-peer protocols or SMS fallback to function in areas with limited internet.",
    description: "Develop a communication app that uses peer-to-peer protocols or SMS fallback to function in areas with limited internet.",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=340&h=190",
  },
  {
    id: "09",
    title: "Build an AI-driven app that uses computer vision to translate ISL gestures into text and speech in multiple Indian languages.",
    description: "Build an AI-driven app that uses computer vision to translate ISL gestures into text and speech in multiple Indian languages.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=340&h=190",
  },
  {
    id: "10",
    title: "Design a conversational assistant trained to provide mental health first aid and connect users to professionals during crises.",
    description: "Design a conversational assistant trained to provide mental health first aid and connect users to professionals during crises.",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=340&h=190",
  },
  {
    id: "11",
    title: "Build a pipeline that processes aerial imagery to detect crop diseases and recommend corrective actions.",
    description: "Build a pipeline that processes aerial imagery to detect crop diseases and recommend corrective actions.",
    image: "https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&q=80&w=340&h=190",
  },
  {
    id: "12",
    title: "Create a mobile assistant that helps visually impaired users navigate unfamiliar environments using spatial audio cues.",
    description: "Create a mobile assistant that helps visually impaired users navigate unfamiliar environments using spatial audio cues.",
    image: "https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&q=80&w=340&h=190",
  }
];

export const timelineData: TimelineStep[] = [
  {
    id: 0,
    title: "Registrations and Idea Submission Open",
    date: "Thu, Jul 04, 2025",
    timestamp: "2025-07-04"
  },
  {
    id: 1,
    title: "Introductory and Problem Statement Explainer Session",
    date: "Thu, Jul 08, 2025",
    timestamp: "2025-07-08"
  },
  {
    id: 2,
    title: "Mentor-Mentee Connects - Begins",
    date: "Thu, Jul 08, 2025",
    timestamp: "2025-07-08"
  },
  {
    id: 3,
    title: "Mentor-Mentee Connects - Ends",
    date: "Tue, Jul 16, 2025",
    timestamp: "2025-07-16"
  }
];

export const faqData: FAQItem[] = [
  {
    id: "01",
    question: "Who can participate in the hackathon?",
    answer: "Undergraduate, Graduate/Postgraduate, and PhD students currently enrolled in an Indian institution."
  },
  {
    id: "02",
    question: "What should be the ideal team size?",
    answer: "Each team must consist of 3 to 4 members, possibly from different colleges/universities."
  },
  {
    id: "03",
    question: "What is the cost of participating?",
    answer: "Participation is entirely free. No registration or submission fee is required."
  },
  {
    id: "04",
    question: "Can a recent graduate participate?",
    answer: "Only current students from the 2024–25 academic year are eligible."
  }
];
