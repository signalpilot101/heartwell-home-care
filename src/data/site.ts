import {
  HeartPulse,
  Stethoscope,
  HousePlus,
  Users,
  Activity,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';

export type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
};

export const services: Service[] = [
  {
    icon: HeartPulse,
    title: 'Personal Care',
    description:
      'Dignified help with bathing, grooming, dressing, and mobility — so your loved one feels fresh, comfortable, and confident every day.',
    features: ['Bathing & grooming', 'Dressing assistance', 'Mobility support'],
  },
  {
    icon: Stethoscope,
    title: 'Skilled Nursing',
    description:
      'Licensed nurses deliver expert medical care at home, from medication management to wound care and post-surgical recovery.',
    features: ['Medication management', 'Wound & ostomy care', 'Vitals monitoring'],
  },
  {
    icon: HousePlus,
    title: 'Homemaking & Companionship',
    description:
      'Warm, reliable help with light housekeeping, meal preparation, and the everyday companionship that lifts the spirit.',
    features: ['Meal preparation', 'Light housekeeping', 'Friendly companionship'],
  },
  {
    icon: Activity,
    title: 'Post-Hospital Recovery',
    description:
      'A structured plan to help your loved one regain strength and independence safely after a hospital or rehab stay.',
    features: ['Fall-risk reduction', 'Therapy reminders', 'Recovery check-ins'],
  },
  {
    icon: Users,
    title: 'Dementia & Alzheimer’s Care',
    description:
      'Specially trained caregivers provide patient, person-centered support that honors identity and routine.',
    features: ['Cognitive engagement', 'Wandering safety', 'Family respite'],
  },
  {
    icon: ShieldCheck,
    title: '24/7 Live-In Care',
    description:
      'Round-the-clock support that lets your loved one remain in the home they love, with continuity and true peace of mind.',
    features: ['Continuous supervision', 'Overnight care', 'Caregiver matching'],
  },
];

export type Step = {
  number: string;
  title: string;
  description: string;
};

export const steps: Step[] = [
  {
    number: '01',
    title: 'Free Consultation',
    description:
      'We visit your home, listen to your needs, and learn about your loved one’s routine, preferences, and goals — at no cost or obligation.',
  },
  {
    number: '02',
    title: 'Personalized Care Plan',
    description:
      'A registered nurse builds a tailored plan covering schedules, clinical needs, and the little details that make care feel personal.',
  },
  {
    number: '03',
    title: 'Caregiver Matching',
    description:
      'We match a caregiver whose skills and personality fit your family, then introduce them before care ever begins.',
  },
  {
    number: '04',
    title: 'Ongoing Support',
    description:
      'We check in regularly, adjust the plan as needs change, and stay one phone call away — any hour, any day.',
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  relation: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      'The caregiver they matched with my mother feels like family now. She looks forward to their visits, and I finally sleep through the night knowing she’s safe.',
    name: 'Diane M.',
    relation: 'Daughter of client',
    rating: 5,
  },
  {
    quote:
      'After Dad’s hip surgery, the nursing team handled everything — medications, wound care, even his stubborn moods. He healed at home, which is all he wanted.',
    name: 'Robert & Karen T.',
    relation: 'Family of client',
    rating: 5,
  },
  {
    quote:
      'What stood out was the consistency. Same caregiver, same routine, same warm smile every morning. It gave my grandfather dignity and gave us real peace of mind.',
    name: 'Priya S.',
    relation: 'Granddaughter of client',
    rating: 5,
  },
];

export type Stat = {
  value: string;
  label: string;
};

export const stats: Stat[] = [
  { value: '18+', label: 'Years serving families' },
  { value: '2,400+', label: 'Clients cared for' },
  { value: '98%', label: 'Family satisfaction' },
  { value: '24/7', label: 'Always-available support' },
];

export type Faq = {
  question: string;
  answer: string;
};

export const faqs: Faq[] = [
  {
    question: 'How quickly can care begin?',
    answer:
      'In most cases we can start care within 24 to 48 hours. For urgent post-hospital discharges we offer same-day starts whenever a caregiver is available in your area.',
  },
  {
    question: 'Are your caregivers licensed and insured?',
    answer:
      'Yes. Every caregiver is bonded, fully insured, and background-checked. Skilled nursing visits are performed by licensed RNs or LPNs, and we verify credentials on an ongoing basis.',
  },
  {
    question: 'Do you work with insurance or Medicare?',
    answer:
      'We accept private pay, long-term care insurance, and certain veterans’ benefits. We’ll help you understand your coverage during the free consultation and handle billing transparently.',
  },
  {
    question: 'What if we need to change our caregiver?',
    answer:
      'Compatibility matters. If a match isn’t the right fit — for any reason — we’ll reassign a new caregiver quickly and without any disruption to your loved one’s schedule.',
  },
  {
    question: 'Can care plans change over time?',
    answer:
      'Absolutely. Needs evolve, and so do we. A registered nurse reviews each plan regularly and adjusts hours, services, and clinical support whenever your situation changes.',
  },
];

export type NavLink = { label: string; href: string };

export const navLinks: NavLink[] = [
  { label: 'Services', href: '#services' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'About', href: '#about' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
];
