import {
  FaPython,
  FaJava,
  FaGitAlt,
  FaLinux,
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaInstagram,
  FaExternalLinkAlt,
} from 'react-icons/fa';
import {
  FiWifi,
  FiShare2,
  FiGitMerge,
  FiTarget,
  FiSearch,
  FiActivity,
  FiZap,
  FiCode,
} from 'react-icons/fi';
import { MdSecurity, MdBugReport, MdWeb, MdOutlineVpnLock } from 'react-icons/md';

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const skillCategories = [
  {
    title: 'Programming',
    skills: [
      { name: 'Python', level: 88, icon: FaPython },
      { name: 'Java', level: 78, icon: FaJava },
      { name: 'C / C++', level: 75, icon: FiCode },
    ],
  },
  {
    title: 'Networking',
    skills: [
      { name: 'TCP/IP', level: 85, icon: FiWifi },
      { name: 'Routing', level: 80, icon: FiShare2 },
      { name: 'Switching', level: 78, icon: FiGitMerge },
    ],
  },
  {
    title: 'Cyber Security',
    skills: [
      { name: 'Penetration Testing', level: 82, icon: FiTarget },
      { name: 'Vulnerability Assessment', level: 84, icon: MdBugReport },
      { name: 'Network Security', level: 86, icon: MdSecurity },
      { name: 'Web Security', level: 80, icon: MdWeb },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Nmap', level: 88, icon: FiSearch },
      { name: 'Wireshark', level: 85, icon: FiActivity },
      { name: 'Burp Suite', level: 80, icon: MdOutlineVpnLock },
      { name: 'Metasploit', level: 76, icon: FiZap },
      { name: 'Git', level: 90, icon: FaGitAlt },
      { name: 'Linux', level: 87, icon: FaLinux },
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: 'Portfolio Website',
    description:
      'A 3D interactive cyber-security-themed portfolio built with React Three Fiber, featuring animated scenes, glassmorphism UI and scroll-based motion.',
    stack: ['React', 'Three.js', 'Framer Motion', 'CSS3'],
    demo: '#',
    github: '#',
  },
  {
    id: 2,
    title: 'Attack Detection System',
    description:
      'A network intrusion detection prototype that inspects live traffic patterns and flags anomalous behavior using signature and heuristic based rules.',
    stack: ['Python', 'Scapy', 'Machine Learning', 'Flask'],
    demo: '#',
    github: '#',
  },
  {
    id: 3,
    title: 'Vulnerability Assessment Tool',
    description:
      'An automated scanner that audits web applications and hosts for common misconfigurations, outdated services and known CVEs, then generates a report.',
    stack: ['Python', 'Nmap API', 'Nikto', 'Reporting Engine'],
    demo: '#',
    github: '#',
  },
  {
    id: 4,
    title: 'Network Scanner',
    description:
      'A lightweight LAN discovery utility that maps connected devices, open ports and services in real time with a clean terminal-inspired interface.',
    stack: ['Python', 'Sockets', 'Nmap', 'Rich CLI'],
    demo: '#',
    github: '#',
  },
];

export const education = [
  {
    year: '2023',
    title: 'B.E Computer Science Engineering (Cyber Security)',
    place: 'Karpagam Academy of Higher Education',
    note: 'Expected Graduation: 2027',
  },
];

export const certifications = [
  {
    id: 1,
    title: 'Foundations of Cyber Security',
    issuer: 'In Progress',
  },
  {
    id: 2,
    title: 'Ethical Hacking Essentials',
    issuer: 'In Progress',
  },
  {
    id: 3,
    title: 'Network Security Fundamentals',
    issuer: 'In Progress',
  },
  {
    id: 4,
    title: 'Python for Security',
    issuer: 'In Progress',
  },
];

export const socialLinks = [
  { icon: FaGithub, href: 'https://github.com', label: 'GitHub' },
  { icon: FaLinkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: FaTwitter, href: 'https://twitter.com', label: 'Twitter' },
  { icon: FaInstagram, href: 'https://instagram.com', label: 'Instagram' },
];

export const contactInfo = {
  email: 'mohanram36376@gmail.com',
  phone: '6379602718',
  location: 'Coimbatore, Tamil Nadu',
};

export { FaExternalLinkAlt };
