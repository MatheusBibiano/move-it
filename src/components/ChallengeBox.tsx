import { useContext } from 'react'
import { ChallengesContext } from '../contexts/ChallengesContext'
import { CountdownContext } from '../contexts/CountdownContext'
import { ArrowUpRight, ChevronUp } from 'lucide-react'

export function ChallengeBox() {
  const { activeChallenge, resetChallenge, completeChallenge } = useContext(ChallengesContext)
  const { resetCountdown } = useContext(CountdownContext)

  function handleChallengeSucceeded() {
    completeChallenge()
    resetCountdown()
  }

  function handleChallengeFailed() {
    resetChallenge()
    resetCountdown()
  }

  return (
    <div className="bg-card-bg border border-card-border rounded-2xl p-8 flex flex-col items-center justify-center text-center shadow-sm w-full min-h-[420px] transition-all">
      {activeChallenge ? (
        <div className="flex flex-col items-center justify-between h-full w-full gap-6">
          {/* Active Challenge Badge */}
          <div>
            <span className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={3} />
              Ganhe {activeChallenge.amount} XP
            </span>
          </div>

          {/* Active Challenge Content */}
          <div className="flex flex-col items-center gap-4 my-2">
            <div className="w-18 h-18 bg-brand-blue/10 border border-brand-blue/20 rounded-2xl flex items-center justify-center text-brand-blue">
              <img 
                src={`icons/${activeChallenge.type}.svg`} 
                alt={activeChallenge.type} 
                className="w-10 h-10"
              />
            </div>
            <strong className="text-xl font-bold text-app-title">
              Novo desafio
            </strong>
            <p className="text-sm text-gray-500 dark:text-slate-400 max-w-[340px] leading-relaxed">
              {activeChallenge.description}
            </p>
          </div>

          {/* Active Challenge Actions */}
          <div className="grid grid-cols-2 gap-4 w-full mt-2">
            <button 
              type="button"
              onClick={handleChallengeFailed}
              className="w-full py-4 bg-brand-red hover:bg-brand-red-hover text-white font-bold rounded-xl text-sm transition-all hover:translate-y-[-1px] active:translate-y-[1px] shadow-[0_4px_12px_rgba(232,63,91,0.15)] cursor-pointer"
            >
              Falhei
            </button>
            <button 
              type="button"
              onClick={handleChallengeSucceeded}
              className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl text-sm transition-all hover:translate-y-[-1px] active:translate-y-[1px] shadow-[0_4px_12px_rgba(16,185,129,0.2)] hover:shadow-[0_6px_20px_rgba(16,185,129,0.3)] cursor-pointer"
            >
              Completei
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center gap-6 py-6">
          {/* Chevron Icon Container */}
          <div className="w-14 h-14 bg-brand-blue/5 border border-brand-blue/10 rounded-2xl flex items-center justify-center text-brand-blue shadow-sm">
            <ChevronUp className="w-6 h-6 animate-bounce" strokeWidth={2.5} />
          </div>

          {/* Texts */}
          <div className="flex flex-col gap-2">
            <strong className="text-lg font-bold text-app-title max-w-[260px] mx-auto leading-snug">
              Finalize um ciclo para receber um desafio
            </strong>
            <p className="text-xs text-gray-400 dark:text-slate-500 max-w-[220px] mx-auto leading-relaxed">
              Avance de level completando desafios
            </p>
          </div>

          {/* +XP Pill */}
          <div className="mt-2">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-500 text-xs font-bold tracking-wide select-none">
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={3} />
              +XP por desafio
            </span>
          </div>
        </div>
      )}
    </div>
  )
}