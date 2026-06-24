import Cookies from 'js-cookie'
import { useState, useEffect, useContext } from 'react'
import { CompletedChallenges } from './components/CompletedChallenges'
import { ExperienceBar } from './components/ExperienceBar'
import { ChallengeBox } from './components/ChallengeBox'
import { Countdown } from './components/Countdown'
import { Profile } from './components/Profile'
import { ProfileSetup } from './components/ProfileSetup'

import { Sun, Moon } from 'lucide-react'

import { CountdownProvider } from './contexts/CountdownContext'
import { ChallengesProvider, ChallengesContext } from './contexts/ChallengesContext'

function AppContent({ theme, toggleTheme }: { theme: string; toggleTheme: () => void }) {
  const { isProfileSetup } = useContext(ChallengesContext)

  if (!isProfileSetup) {
    return <ProfileSetup theme={theme} toggleTheme={toggleTheme} />
  }

  return (
    <div className="min-h-screen bg-app-bg text-app-text transition-colors duration-300">
      <div className="max-w-[992px] mx-auto px-6 py-8 min-h-screen flex flex-col justify-between gap-8">
        <header className="flex justify-between items-center w-full">
          <div className="flex items-center gap-3">
            <img 
              src="/logo-full.svg" 
              alt="move.it" 
              className="h-7 transition-all" 
            />
          </div>
          
          <button 
            onClick={toggleTheme}
            className="p-2.5 rounded-xl bg-card-bg border border-card-border text-app-title shadow-sm hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center justify-center"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? (
              <Sun className="w-5 h-5 text-amber-400" />
            ) : (
              <Moon className="w-5 h-5 text-indigo-600" />
            )}
          </button>
        </header>

        <main className="flex-1 flex flex-col justify-center gap-10 w-full">
          <ExperienceBar />

          <CountdownProvider>
            <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-stretch w-full mt-4">
              <div className="flex flex-col gap-4">
                <Profile />
                <CompletedChallenges />
                <Countdown />
              </div>
              <div className="flex">
                <ChallengeBox />
              </div>
            </div>
          </CountdownProvider>
        </main>

        <footer className="text-center text-xs text-gray-400 dark:text-slate-600">
          <p>© {new Date().getFullYear()} move.it</p>
        </footer>
      </div>
    </div>
  )
}

export default function App() {
  // Read cookies on the client side
  const level = Number(Cookies.get('level') ?? 1)
  const currentExperience = Number(Cookies.get('currentExperience') ?? 0)
  const challengesCompleted = Number(Cookies.get('challengesCompleted') ?? 0)

  // Initialize theme from localStorage or system preference
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme')
    if (saved) return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    const root = window.document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    localStorage.setItem('theme', theme)
  }, [theme])

  function toggleTheme() {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'))
  }

  return (
    <ChallengesProvider 
      level={level} 
      currentExperience={currentExperience} 
      challengesCompleted={challengesCompleted}
    >
      <AppContent theme={theme} toggleTheme={toggleTheme} />
    </ChallengesProvider>
  )
}
