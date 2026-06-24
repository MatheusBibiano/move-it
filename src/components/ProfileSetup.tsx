import { useState, FormEvent, useContext, useRef } from 'react'
import { ChallengesContext } from '../contexts/ChallengesContext'
import { Upload, User, Camera, Loader2, ChevronRight, Check, Sun, Moon } from 'lucide-react'
import { fileToBase64, githubAvatarToBase64 } from '../utils/image'

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

interface ProfileSetupProps {
  theme: string
  toggleTheme: () => void
}

export function ProfileSetup({ theme, toggleTheme }: ProfileSetupProps) {
  const { saveProfile } = useContext(ChallengesContext)
  
  const [name, setName] = useState('')
  const [githubUser, setGithubUser] = useState('')
  const [avatar, setAvatar] = useState('')
  const [isLoadingGithub, setIsLoadingGithub] = useState(false)
  const [githubError, setGithubError] = useState('')
  
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Handle Github import
  async function handleImportGithub() {
    if (!githubUser.trim()) {
      setGithubError('Digite um usuário do GitHub')
      return
    }

    setIsLoadingGithub(true)
    setGithubError('')

    try {
      const response = await fetch(`https://api.github.com/users/${githubUser.trim()}`)
      
      if (!response.ok) {
        throw new Error('Usuário não encontrado')
      }

      const data = await response.json()
      
      if (data.name) {
        setName(data.name)
      }
      
      if (data.avatar_url) {
        const base64Avatar = await githubAvatarToBase64(data.avatar_url)
        setAvatar(base64Avatar)
      }
    } catch (err: any) {
      setGithubError(err.message || 'Erro ao buscar usuário. Tente novamente.')
    } finally {
      setIsLoadingGithub(false)
    }
  }

  // Handle File upload
  async function handleFileUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const files = event.target.files
    if (files && files.length > 0) {
      const file = files[0]
      if (!file.type.startsWith('image/')) {
        alert('Por favor, selecione uma imagem válida.')
        return
      }
      try {
        const base64 = await fileToBase64(file)
        setAvatar(base64)
        // Clear Github input to avoid confusion, though not strictly necessary
        setGithubError('')
      } catch (err) {
        alert('Erro ao processar imagem.')
      }
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!name.trim()) return
    
    // Save profile (default avatar if none selected)
    const finalAvatar = avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'
    saveProfile(name.trim(), finalAvatar)
  }

  return (
    <div className="min-h-screen bg-app-bg text-app-text flex flex-col justify-center items-center px-6 py-12 transition-colors duration-300 relative overflow-hidden">
      {/* Theme Toggle Button */}
      <div className="absolute top-6 right-6 z-20">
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
      </div>

      {/* Decorative background shapes */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-brand-blue/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-[450px] w-full bg-card-bg border border-card-border shadow-2xl rounded-3xl p-8 md:p-10 relative z-10 transition-all duration-300">
        
        {/* Logo and Greeting */}
        <div className="flex flex-col items-center text-center mb-8">
          <img src="/logo-full.svg" alt="move.it" className="h-8 mb-6" />
          <h1 className="text-2xl font-extrabold text-app-title tracking-tight leading-tight">
            Bem-vindo ao move.it!
          </h1>
          <p className="text-sm text-gray-500 dark:text-slate-400 mt-2">
            Crie seu perfil para começar a focar nas suas tarefas e evoluir de nível.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          
          {/* Avatar Preview & Custom Upload trigger */}
          <div className="flex flex-col items-center gap-3">
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="group relative w-24 h-24 rounded-full border-2 border-dashed border-brand-blue hover:border-brand-blue-hover cursor-pointer flex items-center justify-center overflow-hidden transition-all bg-app-bg hover:scale-105 active:scale-95 shadow-sm"
              title="Clique para fazer upload"
            >
              {avatar ? (
                <img 
                  src={avatar} 
                  alt="Avatar preview" 
                  className="w-full h-full object-cover"
                />
              ) : (
                <User className="w-10 h-10 text-gray-400 dark:text-slate-500 group-hover:text-brand-blue transition-colors" />
              )}
              
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                <Camera className="w-6 h-6 text-white" />
              </div>
            </div>
            
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="text-xs font-semibold text-brand-blue hover:text-brand-blue-hover flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <Upload className="w-3.5 h-3.5" />
              Enviar imagem
            </button>
            <input 
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              className="hidden"
              accept="image/*"
            />
          </div>

          <hr className="border-card-border" />

          {/* GitHub Username Section */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-slate-500">
              Puxar foto do GitHub (Opcional)
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <GithubIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-slate-500" />
                <input 
                  type="text"
                  value={githubUser}
                  onChange={(e) => setGithubUser(e.target.value)}
                  placeholder="Seu usuário do GitHub"
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-app-bg border border-card-border text-app-title text-sm focus:outline-none focus:border-brand-blue transition-all"
                />
              </div>
              <button
                type="button"
                onClick={handleImportGithub}
                disabled={isLoadingGithub}
                className="px-4 py-2.5 rounded-xl bg-brand-blue hover:bg-brand-blue-hover disabled:bg-brand-blue/50 text-white font-bold text-sm cursor-pointer active:scale-95 disabled:pointer-events-none transition-all flex items-center justify-center gap-1.5"
              >
                {isLoadingGithub ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  'Importar'
                )}
              </button>
            </div>
            {githubError && (
              <span className="text-xs text-brand-red font-medium mt-1 block">
                {githubError}
              </span>
            )}
          </div>

          {/* User Name Section */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-slate-500">
              Seu Nome (Obrigatório)
            </label>
            <input 
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Como quer ser chamado?"
              className="w-full px-4 py-2.5 rounded-xl bg-app-bg border border-card-border text-app-title text-sm focus:outline-none focus:border-brand-blue transition-all"
            />
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={!name.trim()}
            className="w-full mt-2 py-3.5 rounded-xl bg-brand-green hover:bg-brand-green-hover disabled:bg-brand-green/40 text-white font-bold text-base cursor-pointer disabled:cursor-not-allowed hover:shadow-lg hover:shadow-brand-green/20 disabled:shadow-none active:scale-95 disabled:pointer-events-none transition-all flex items-center justify-center gap-2"
          >
            Começar jornada
            <ChevronRight className="w-5 h-5" />
          </button>

        </form>
      </div>
    </div>
  )
}
