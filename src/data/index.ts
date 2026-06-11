export const personalInfo = {
  name: 'Ahmed Hassan Gondal',
  title: 'Aspiring Data Scientist',
  email: 'gondalahmed135@gmail.com',
  github: 'https://github.com/AhmedHassanGondal',
  linkedin: 'https://linkedin.com/in/ahmed-hassan-gondal',
  location: 'Islamabad, Pakistan',
  university: 'BS Computer Science',
}

export const navLinks = [
  { id: 'about', title: 'About' },
  { id: 'education', title: 'Education' },
  { id: 'skills', title: 'Skills' },
  { id: 'projects', title: 'Projects' },
  { id: 'feedback', title: 'Feedback' },
  { id: 'contact', title: 'Contact' },
]

export interface SkillGroup {
  category: string
  color: string
  items: { name: string; level: number }[]
}

export const skills: SkillGroup[] = [
  {
    category: 'Languages',
    color: 'from-sky-400 to-cyan-400',
    items: [
      { name: 'Python', level: 90 },
      { name: 'SQL', level: 75 },
      { name: 'C++', level: 65 },
    ],
  },
  {
    category: 'ML / Deep Learning',
    color: 'from-violet-400 to-purple-400',
    items: [
      { name: 'TensorFlow / Keras', level: 80 },
      { name: 'Scikit-Learn', level: 85 },
      { name: 'OpenCV', level: 75 },
      { name: 'Neural Networks', level: 78 },
    ],
  },
  {
    category: 'Data Science',
    color: 'from-indigo-400 to-blue-400',
    items: [
      { name: 'Pandas', level: 85 },
      { name: 'NumPy', level: 85 },
      { name: 'Matplotlib', level: 80 },
      { name: 'Seaborn', level: 78 },
    ],
  },
  {
    category: 'Tools & DevOps',
    color: 'from-emerald-400 to-teal-400',
    items: [
      { name: 'Git & GitHub', level: 80 },
      { name: 'Jupyter Notebook', level: 85 },
      { name: 'VS Code', level: 90 },
      { name: 'Anaconda', level: 75 },
    ],
  },
]

export interface Project {
  id: number
  title: string
  description: string
  tech: string[]
  github: string
  date: string
  category: string
  featured: boolean
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Neural Storyteller: Image Captioning',
    description:
      'Multimodal deep learning system that generates natural language captions for images using ResNet50 for CNN feature extraction and a Seq2Seq LSTM decoder. Trained on the Flickr30k dataset.',
    tech: ['Python', 'TensorFlow', 'Keras', 'ResNet50', 'LSTM', 'NumPy'],
    github: 'https://github.com/AhmedHassanGondal',
    date: 'Mar 2026',
    category: 'Deep Learning',
    featured: true,
  },
  {
    id: 2,
    title: 'MiniCURE-OR: Robust Vision',
    description:
      'Robustness analysis of object recognition models under real-world image degradations. Benchmarked DL models against blur, noise, and lighting variations using the Mini CURE-OR dataset.',
    tech: ['Python', 'OpenCV', 'TensorFlow', 'Jupyter'],
    github: 'https://github.com/AhmedHassanGondal/minicure-or-robust-vision',
    date: 'Dec 2025',
    category: 'Computer Vision',
    featured: true,
  },
  {
    id: 3,
    title: 'Retail Price Intelligence',
    description:
      'End-to-end retail price analysis pipeline. Scraped, cleaned, and analyzed product pricing data across multiple categories. Applied statistical modeling to identify pricing patterns and anomalies.',
    tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
    github: 'https://github.com/AhmedHassanGondal',
    date: 'Mar 2026',
    category: 'Data Science',
    featured: false,
  },
  {
    id: 4,
    title: 'Disease Diagnosis & Feature Analysis',
    description:
      'Classification models for medical diagnosis prediction with feature engineering, correlation analysis, and model comparison across Logistic Regression, Random Forest, and SVM algorithms.',
    tech: ['Python', 'Scikit-Learn', 'Pandas', 'Matplotlib'],
    github: 'https://github.com/AhmedHassanGondal',
    date: 'Dec 2025',
    category: 'Machine Learning',
    featured: false,
  },
  {
    id: 5,
    title: 'Cipher Desktop App',
    description:
      'Comprehensive cryptography desktop app implementing classical ciphers (Caesar, Vigenère, Playfair, Hill) and modern encryption (AES-128, DES) with Diffie-Hellman key exchange.',
    tech: ['Python', 'CustomTkinter', 'AES-128', 'DES'],
    github: 'https://github.com/AhmedHassanGondal',
    date: 'Dec 2025',
    category: 'Software Dev',
    featured: false,
  },
]

export const categoryStyle: Record<string, string> = {
  'Deep Learning': 'bg-violet-500/10 text-violet-300 border-violet-500/20',
  'Computer Vision': 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20',
  'Data Science': 'bg-blue-500/10 text-blue-300 border-blue-500/20',
  'Machine Learning': 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20',
  'Software Dev': 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
}
