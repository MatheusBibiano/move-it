import { useContext } from 'react'
import { ChallengesContext } from '../contexts/ChallengesContext'

export function LevelUpModal() {
  const { level, closeLevelUpModal } = useContext(ChallengesContext)

  return (
    <div className="fixed inset-0 bg-[#0f121d]/85 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-card-bg border border-card-border p-10 rounded-2xl max-w-xs w-full relative flex flex-col items-center justify-center text-center shadow-2xl scale-up">
        {/* Level display with background icon or styling */}
        <header className="text-8xl font-black text-brand-blue/90 font-rajdhani bg-clip-text select-none">
          {level}
        </header>

        <strong className="text-2xl font-extrabold text-app-title mt-4">
          Parabéns
        </strong>
        <p className="text-sm text-gray-500 dark:text-slate-400 mt-2">
          Você alcançou um novo level!
        </p>

        {/* Close Button */}
        <button 
          type="button" 
          onClick={closeLevelUpModal}
          className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-400 hover:text-gray-600 dark:hover:text-slate-200 transition-colors cursor-pointer"
          aria-label="Fechar"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  )
}