import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { ChallengesContext } from "./ChallengesContext";

interface CountdownContextData {
  minutes: number;
  seconds: number;
  hasFinished: boolean;
  isActive: boolean;
  startCountdown: () => void;
  resetCountdown: () => void;
}

interface CountdownProviderProps {
  children: ReactNode
}

export const CountdownContext = createContext({} as CountdownContextData)

let countdownTimeout: ReturnType<typeof setTimeout>

export function CountdownProvider({ children }: CountdownProviderProps) {
  
  const { startNewChallenge, countdownTime } = useContext(ChallengesContext)

  const [time, setTime] = useState(countdownTime * 60)
  const [isActive, setIsActive] = useState(false)
  const [hasFinished, setHasFinished] = useState(false)

  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  function startCountdown() {
    setIsActive(true)
  }

  function resetCountdown() {
    clearTimeout(countdownTimeout);
    setIsActive(false);
    setTime(countdownTime * 60)
    setHasFinished(false)
  }

  useEffect(() => {
    if (!isActive && !hasFinished) {
      setTime(countdownTime * 60)
    }
  }, [countdownTime, isActive, hasFinished])

  useEffect(() => {
    if(isActive && time > 0) {
      countdownTimeout = setTimeout(() => {
        setTime(time - 1)
      }, 1000)
    } else if (isActive && time === 0) {
      setHasFinished(true)
      setIsActive(false)
      startNewChallenge()
    }
  }, [isActive, time])
  
  return (
    <CountdownContext.Provider value={{
      minutes, 
      seconds, 
      hasFinished, 
      isActive, 
      startCountdown, 
      resetCountdown
      }}>
      { children }
    </CountdownContext.Provider>
  )
}