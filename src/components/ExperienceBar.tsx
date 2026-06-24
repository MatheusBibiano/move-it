import { useContext } from 'react'
import { ChallengesContext } from '../contexts/ChallengesContext'

export function ExperienceBar() {
  const { currentExperience, experienceToNextLevel } = useContext(ChallengesContext)

  const percentToNextLevel = Math.round(currentExperience * 100) / experienceToNextLevel

  return (
    <div className="flex items-center gap-4 w-full select-none">
      <span className="text-xs font-semibold text-gray-400 min-w-[40px] text-right">
        {currentExperience} XP
      </span>
      <div className="flex-1 h-1.5 bg-gray-200 dark:bg-slate-800 rounded-full relative overflow-hidden">
        <div 
          className="h-full bg-emerald-500 rounded-full transition-all duration-500 ease-out" 
          style={{ width: `${percentToNextLevel}%` }} 
        />
      </div>
      <span className="text-xs font-semibold text-gray-400 min-w-[40px]">
        {experienceToNextLevel} XP
      </span>
    </div>
  )
}