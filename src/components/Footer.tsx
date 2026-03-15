import { FiGithub, FiLinkedin, FiMail, FiDownload } from 'react-icons/fi'
import { personalInfo } from '../data'

const Footer = () => {
  return (
    <footer className="py-8 bg-[#030712] border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-gray-600 text-sm">
          © 2026{' '}
          <span className="text-gray-500 font-medium">Ahmed Hassan Gondal</span>
          {' '}· Built with React & Tailwind
        </p>

        <div className="flex items-center gap-5">
          <a
            href="/CV.pdf"
            download="Ahmed_Hassan_Gondal_CV.pdf"
            className="flex items-center gap-1.5 text-gray-600 hover:text-indigo-400 transition-colors text-xs font-medium"
            aria-label="Download CV"
          >
            <FiDownload size={14} />
            <span>CV</span>
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="text-gray-600 hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <FiGithub size={17} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-gray-600 hover:text-white transition-colors"
            aria-label="LinkedIn"
          >
            <FiLinkedin size={17} />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="text-gray-600 hover:text-white transition-colors"
            aria-label="Email"
          >
            <FiMail size={17} />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
