import type { ImageMetadata } from 'astro';
import hatties from './assets/portfolio/hatties.jpg';
import sylvan from './assets/portfolio/sylvan.jpg';
import caprep from './assets/portfolio/caprep.jpg';
import isen from './assets/portfolio/isen.jpg';
import vmjr from './assets/portfolio/vmjr.jpg';
import putnam from './assets/portfolio/putnammarket.jpg';
import kodiak from './assets/portfolio/kodiakconstruction.jpg';
import saratogaArts from './assets/portfolio/saratogaarts.jpg';
import matt from './assets/team/matt.jpg';
import vanessa from './assets/team/vanessa.jpg';

export const site = {
  name: 'Kernel Creative Media',
  metaDescription:
    'Kernel Creative Media builds websites and apps and helps businesses reach customers through digital marketing, advertising, and brand strategy.',
  description:
    'Kernel Creative Media is an integrated web and marketing firm with almost two decades of experience. We listen, collaborate, and form customized solutions for you. Let us help grow your business and make it remarkable!',
};

export const nav = [
  { name: 'About', href: '/#about' },
  { name: 'Services', href: '/#services' },
  { name: 'Portfolio', href: '/#portfolio' },
  { name: 'Team', href: '/#team' },
  { name: 'Contact', href: '/#contact' },
];

export const stats = [
  { icon: 'trophy', value: '137', label: 'Cool things done' },
  { icon: 'coffee', value: '3682', label: 'Cups of pour over coffee' },
  { icon: 'gamepad', value: '18254', label: 'Hours of gaming' },
  { icon: 'code', value: '96724', label: 'Lines of code written' },
] as const;

export const services = [
  {
    icon: 'mobile',
    color: '#609cec',
    name: 'Web and App Development',
    text: 'We specialize in open source technologies to deliver cutting edge responsive websites, progressive web applications, content management systems, and mobile apps to suit all your needs.',
  },
  {
    icon: 'chart',
    color: '#fcd419',
    name: 'Strategy',
    text: 'We start by assessing your brand and current plan, then craft big ideas to form a detailed and impactful plan.',
  },
  {
    icon: 'bullhorn',
    color: '#cb79e6',
    name: 'Marketing',
    text: 'We know how to target your audience and the ever changing way they get their information. Digital Marketing, Social Media, multimedia advertising, PR – we’ll decide the right place and right time to make an impact.',
  },
] as const;

export const values = [
  { icon: 'plane', name: 'Be unique' },
  { icon: 'brush', name: 'Be bold' },
  { icon: 'beer', name: 'Be fun' },
] as const;

interface Project {
  name: string;
  image: ImageMetadata;
  type: 'web' | 'marketing';
}

export const portfolio: Project[] = [
  { name: 'Hattie’s Restaurant', image: hatties, type: 'web' },
  { name: 'Sylvan Learning', image: sylvan, type: 'marketing' },
  { name: 'Capital Repertory Theatre', image: caprep, type: 'marketing' },
  { name: 'Isen & Company', image: isen, type: 'web' },
  { name: 'VMJR Companies', image: vmjr, type: 'marketing' },
  { name: 'Putnam Market', image: putnam, type: 'web' },
  { name: 'Kodiak Construction', image: kodiak, type: 'marketing' },
  { name: 'Saratoga Arts', image: saratogaArts, type: 'web' },
];

export const team = [
  { name: 'Matt Banks', title: 'Partner', role: 'Lead Engineer', image: matt },
  { name: 'Vanessa Banks', title: 'Partner', role: 'Marketing Director', image: vanessa },
];
