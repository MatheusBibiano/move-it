import { createContext, ReactNode, useEffect, useState } from 'react'
import Cookies from "js-cookie"

import challenges from '../../challenges.json'
import { LevelUpModal } from '../components/LevelUpModal'
import { SettingsModal } from '../components/SettingsModal'

interface Challenge {
  type: 'body' | 'eye'
  description: string
  amount: number
}

interface ChallengesContextData {
  level: number 
  currentExperience: number 
  challengesCompleted: number
  experienceToNextLevel: number
  activeChallenge: Challenge | null
  levelUp: () => void
  startNewChallenge: () => void
  resetChallenge: () => void
  completeChallenge: () => void
  closeLevelUpModal: () => void
  
  // Profile settings state
  profileName: string
  profileAvatar: string
  countdownTime: number
  isProfileSetup: boolean
  isSettingsOpen: boolean
  saveProfile: (name: string, avatar: string, countdownTime?: number) => void
  openSettings: () => void
  closeSettings: () => void
}

interface ChallengesProviderProps {
  children: ReactNode
  level: number
  currentExperience: number
  challengesCompleted: number
}

export const ChallengesContext = createContext({} as ChallengesContextData)

export function ChallengesProvider({ children, ...rest }: ChallengesProviderProps) {
  const [level, setLevel] = useState(rest.level)
  const [currentExperience, setCurrentExperience] = useState(rest.currentExperience)
  const [challengesCompleted, setChallengesCompleted] = useState(rest.challengesCompleted)
  const [isLevelUpModalOpen, setIsLevelUpModalOpen] = useState(false)
  const [activeChallenge, setActiveChallenge] = useState<Challenge | null>(null)

  // Profile state
  const [profileName, setProfileName] = useState(() => {
    return localStorage.getItem('moveit:profileName') || ''
  })
  const [profileAvatar, setProfileAvatar] = useState(() => {
    return localStorage.getItem('moveit:profileAvatar') || ''
  })
  const [countdownTime, setCountdownTime] = useState(() => {
    const savedTime = localStorage.getItem('moveit:countdownTime')
    return savedTime ? Number(savedTime) : 25
  })
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)

  const isProfileSetup = !!profileName

  const experienceToNextLevel = Math.pow((level + 1) * 4, 2)

  useEffect(() => {
    Notification.requestPermission()
  }, [])

  useEffect(() => {
    Cookies.set('level', String(level))
    Cookies.set('currentExperience', String(currentExperience))
    Cookies.set('challengesCompleted', String(challengesCompleted))
  }, [level, currentExperience, challengesCompleted])

  function levelUp() {
    setLevel(level + 1)
    setIsLevelUpModalOpen(true)
  }

  function closeLevelUpModal() {
    setIsLevelUpModalOpen(false)
  }

  function startNewChallenge() {
    const randomChallengeIndex = Math.floor(Math.random() * challenges.length)
    const challenge = challenges[randomChallengeIndex] as Challenge

    setActiveChallenge(challenge)

    new Audio('/notification.mp3').play()

    if (Notification.permission === 'granted') {
      new Notification('Novo desafio 🎉', { 
        body: `Valendo ${challenge.amount}xp!`
      })
    }
  }

  function resetChallenge() {
    setActiveChallenge(null)
  }

  function completeChallenge() {
    if (!activeChallenge) return

    const { amount } = activeChallenge

    let finalExperience = currentExperience + amount

    if (finalExperience >= experienceToNextLevel) {
      finalExperience = finalExperience - experienceToNextLevel
      levelUp()
    }

    setCurrentExperience(finalExperience)
    setActiveChallenge(null)
    setChallengesCompleted(challengesCompleted + 1)
  }

  function saveProfile(name: string, avatar: string, time?: number) {
    setProfileName(name)
    setProfileAvatar(avatar)
    localStorage.setItem('moveit:profileName', name)
    localStorage.setItem('moveit:profileAvatar', avatar)
    if (time !== undefined) {
      setCountdownTime(time)
      localStorage.setItem('moveit:countdownTime', String(time))
    }
  }

  function openSettings() {
    setIsSettingsOpen(true)
  }

  function closeSettings() {
    setIsSettingsOpen(false)
  }
  
  return (
    <ChallengesContext.Provider value={{ 
      level, 
      currentExperience, 
      challengesCompleted, 
      activeChallenge,
      experienceToNextLevel,
      levelUp,
      startNewChallenge,
      resetChallenge,
      completeChallenge,
      closeLevelUpModal,
      
      profileName,
      profileAvatar,
      countdownTime,
      isProfileSetup,
      isSettingsOpen,
      saveProfile,
      openSettings,
      closeSettings
      }}
    >
      { children }
      { isLevelUpModalOpen && <LevelUpModal />}
      { isSettingsOpen && <SettingsModal />}
    </ChallengesContext.Provider>
  )
}