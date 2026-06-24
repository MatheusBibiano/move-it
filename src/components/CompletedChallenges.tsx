import { useContext } from 'react'
import { ChallengesContext } from '../contexts/ChallengesContext'
import { Check } from 'lucide-react'

export function CompletedChallenges() {
  const { challengesCompleted } = useContext(ChallengesContext)

  return (
    <div className="bg-card-bg border border-card-border rounded-2xl p-5 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-3">
        <div className="w-6 h-6 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-500">
          <Check className="w-3.5 h-3.5" strokeWidth={3} />
        </div>
        <span className="font-medium text-app-text text-sm">
          Desafios completos
        </span>
      </div>
      <span className="text-xl font-extrabold text-app-title">
        {challengesCompleted}
      </span>
    </div>
  )
}