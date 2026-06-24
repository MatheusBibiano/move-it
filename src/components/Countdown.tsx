import { useContext } from 'react'
import { CountdownContext } from '../contexts/CountdownContext'
import { Clock, Play, X, CheckCircle } from 'lucide-react'

export function Countdown() {
  const {
    minutes, 
    seconds, 
    hasFinished, 
    isActive, 
    startCountdown, 
    resetCountdown
  } = useContext(CountdownContext)

  const [minuteLeft, minuteRight] = String(minutes).padStart(2, '0').split('')
  const [secondLeft, secondRight] = String(seconds).padStart(2, '0').split('')

  return (
    <div className="flex flex-col gap-3">
      <div className="bg-card-bg border border-card-border rounded-2xl p-5 flex flex-col gap-4 shadow-sm">
        {/* Card Header */}
        <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-gray-400 dark:text-slate-500 h-5">
          {isActive ? (
            <>
              <span className="text-gray-400 dark:text-slate-400">Em andamento</span>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
            </>
          ) : (
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" strokeWidth={2.5} />
              <span>Duração do ciclo</span>
            </div>
          )}
        </div>

        {/* Countdown Digits */}
        <div className="flex items-center justify-center font-rajdhani font-semibold text-7xl md:text-8xl text-digit-text select-none">
          <div className="flex-1 bg-digit-bg border border-card-border py-4 rounded-2xl shadow-sm text-center font-bold">
            {minuteLeft}
          </div>
          <div className="flex-1 bg-digit-bg border border-card-border py-4 rounded-2xl shadow-sm text-center font-bold ml-1.5">
            {minuteRight}
          </div>
          <span className="mx-2 text-gray-300 dark:text-slate-700 font-normal">:</span>
          <div className="flex-1 bg-digit-bg border border-card-border py-4 rounded-2xl shadow-sm text-center font-bold">
            {secondLeft}
          </div>
          <div className="flex-1 bg-digit-bg border border-card-border py-4 rounded-2xl shadow-sm text-center font-bold ml-1.5">
            {secondRight}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      {hasFinished ? (
        <button 
          disabled
          className="w-full py-4.5 bg-card-bg border border-card-border text-gray-400 dark:text-slate-500 font-bold rounded-2xl cursor-not-allowed text-base shadow-sm border-b-4 border-b-brand-green dark:border-b-brand-green/60 transition-colors flex items-center justify-center gap-2"
        > 
          Ciclo encerrado
          <CheckCircle className="w-5 h-5 text-brand-green" strokeWidth={2.5} />
        </button>
      ) : (
        <>
          {isActive ? (
            <button 
              type="button" 
              onClick={resetCountdown}
              className="w-full py-4.5 bg-brand-red hover:bg-brand-red-hover text-white font-bold rounded-2xl text-base flex items-center justify-center gap-2 shadow-[0_6px_24px_rgba(232,63,91,0.25)] hover:shadow-[0_8px_28px_rgba(232,63,91,0.35)] transition-all hover:translate-y-[-1px] active:translate-y-[1px] cursor-pointer"
            > 
              <X className="w-5 h-5" strokeWidth={2.5} />
              Abandonar ciclo
            </button>
          ) : (
            <button 
              type="button" 
              onClick={startCountdown}
              className="w-full py-4.5 bg-brand-blue hover:bg-brand-blue-hover text-white font-bold rounded-2xl text-base flex items-center justify-center gap-2 shadow-[0_6px_24px_rgba(89,101,224,0.25)] hover:shadow-[0_8px_28px_rgba(89,101,224,0.35)] transition-all hover:translate-y-[-1px] active:translate-y-[1px] cursor-pointer"
            > 
              <Play className="w-5 h-5 fill-current" />
              Iniciar um ciclo
            </button>
          )}
        </>
      )}
    </div>
  )
}