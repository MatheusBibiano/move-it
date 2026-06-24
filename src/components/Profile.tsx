import { useContext } from 'react'
import { ChallengesContext } from '../contexts/ChallengesContext'
import { Settings } from 'lucide-react'

export function Profile() {
  const { level, currentExperience, profileName, profileAvatar, openSettings } = useContext(ChallengesContext)

  return (
    <div className="bg-card-bg border border-card-border rounded-2xl p-5 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-4">
        <div className="relative">
          <img 
            src={profileAvatar} 
            alt={profileName} 
            className="w-14 h-14 rounded-full border-2 border-brand-blue object-cover" 
          />
          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-card-bg" />
        </div>
        <div>
          <strong className="text-base font-bold text-app-title leading-tight block">
            {profileName}
          </strong>
          
          <p className="flex items-center gap-1 text-emerald-500 mt-1">
            <svg 
              className="w-3.5 h-3.5 fill-current" 
              viewBox="0 0 24 24"
            >
              <path d="M4 15l8-8 8 8H4z" />
            </svg>
            <span className="text-xs font-bold uppercase tracking-wider">
              Level {level}
            </span>
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="text-right pr-2">
          <span className="text-[10px] font-bold tracking-wider text-gray-400 dark:text-slate-500 uppercase block">
            XP Total
          </span>
          <span className="text-xl font-extrabold text-app-title block mt-0.5">
            {currentExperience}
          </span>
        </div>

        <button 
          type="button"
          onClick={openSettings}
          className="p-2 rounded-xl bg-app-bg hover:bg-gray-100 dark:hover:bg-slate-800 border border-card-border text-gray-400 hover:text-brand-blue cursor-pointer transition-all flex items-center justify-center active:scale-95"
          title="Editar Perfil"
        >
          <Settings className="w-4.5 h-4.5" />
        </button>
      </div>
    </div>
  )
}