import { useState, FormEvent, useContext, useRef, useEffect } from 'react'
import { ChallengesContext } from '../contexts/ChallengesContext'
import { Upload, User, Camera, Loader2, X, Save } from 'lucide-react'
import { fileToBase64, githubAvatarToBase64 } from '../utils/image'

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

export function SettingsModal() {
  const { profileName, profileAvatar, countdownTime, saveProfile, closeSettings } = useContext(ChallengesContext)
  
  const [name, setName] = useState(profileName)
  const [githubUser, setGithubUser] = useState('')
  const [avatar, setAvatar] = useState(profileAvatar)
  const [customTime, setCustomTime] = useState(countdownTime)
  const [isLoadingGithub, setIsLoadingGithub] = useState(false)
  const [githubError, setGithubError] = useState('')
  
  const fileInputRef = useRef<HTMLInputElement>(null)

  // In case the profileName or profileAvatar change externally (though unlikely while open)
  useEffect(() => {
    setName(profileName)
    setAvatar(profileAvatar)
    setCustomTime(countdownTime)
  }, [profileName, profileAvatar, countdownTime])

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
        setGithubError('')
      } catch (err) {
        alert('Erro ao processar imagem.')
      }
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!name.trim() || customTime < 1) return
    
    saveProfile(name.trim(), avatar, customTime)
    closeSettings()
  }

  return (
    <div className="fixed inset-0 bg-[#0f121d]/85 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-card-bg border border-card-border p-6 md:p-8 rounded-3xl max-w-md w-full relative flex flex-col shadow-2xl scale-up">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-extrabold text-app-title">Editar Perfil</h2>
          <button 
            type="button" 
            onClick={closeSettings}
            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-400 hover:text-gray-600 dark:hover:text-slate-200 transition-colors cursor-pointer"
            aria-label="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          
          {/* Avatar Preview */}
          <div className="flex flex-col items-center gap-2">
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="group relative w-20 h-20 rounded-full border-2 border-dashed border-brand-blue hover:border-brand-blue-hover cursor-pointer flex items-center justify-center overflow-hidden transition-all bg-app-bg hover:scale-105 active:scale-95 shadow-sm"
              title="Clique para alterar foto"
            >
              {avatar ? (
                <img 
                  src={avatar} 
                  alt="Avatar preview" 
                  className="w-full h-full object-cover"
                />
              ) : (
                <User className="w-8 h-8 text-gray-400 dark:text-slate-500 group-hover:text-brand-blue transition-colors" />
              )}
              
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                <Camera className="w-5 h-5 text-white" />
              </div>
            </div>
            
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="text-xs font-semibold text-brand-blue hover:text-brand-blue-hover flex items-center gap-1 cursor-pointer transition-colors"
            >
              <Upload className="w-3.5 h-3.5" />
              Enviar nova foto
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
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-slate-500">
              Atualizar foto via GitHub
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <GithubIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-slate-500" />
                <input 
                  type="text"
                  value={githubUser}
                  onChange={(e) => setGithubUser(e.target.value)}
                  placeholder="Usuário do GitHub"
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-app-bg border border-card-border text-app-title text-sm focus:outline-none focus:border-brand-blue transition-all"
                />
              </div>
              <button
                type="button"
                onClick={handleImportGithub}
                disabled={isLoadingGithub}
                className="px-3 py-2 rounded-xl bg-brand-blue hover:bg-brand-blue-hover disabled:bg-brand-blue/50 text-white font-bold text-xs cursor-pointer active:scale-95 disabled:pointer-events-none transition-all flex items-center justify-center gap-1"
              >
                {isLoadingGithub ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  'Puxar'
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
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-slate-500">
              Nome do Usuário
            </label>
            <input 
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Digite seu nome"
              className="w-full px-4 py-2 rounded-xl bg-app-bg border border-card-border text-app-title text-sm focus:outline-none focus:border-brand-blue transition-all"
            />
          </div>

          {/* Duração do Ciclo Section */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-slate-500">
              Tempo do Ciclo (minutos)
            </label>
            <input 
              type="number"
              required
              min={1}
              max={1440}
              value={customTime}
              onChange={(e) => setCustomTime(Number(e.target.value))}
              placeholder="Ex: 25"
              className="w-full px-4 py-2 rounded-xl bg-app-bg border border-card-border text-app-title text-sm focus:outline-none focus:border-brand-blue transition-all"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 mt-4">
            <button
              type="button"
              onClick={closeSettings}
              className="flex-1 py-2.5 rounded-xl border border-card-border text-app-title font-bold text-sm cursor-pointer hover:bg-gray-100 dark:hover:bg-slate-800 active:scale-95 transition-all text-center"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={!name.trim() || customTime < 1}
              className="flex-1 py-2.5 rounded-xl bg-brand-green hover:bg-brand-green-hover disabled:bg-brand-green/40 text-white font-bold text-sm cursor-pointer disabled:cursor-not-allowed active:scale-95 disabled:pointer-events-none transition-all flex items-center justify-center gap-1.5 shadow-sm"
            >
              <Save className="w-4 h-4" />
              Salvar
            </button>
          </div>

        </form>
      </div>
    </div>
  )
}
