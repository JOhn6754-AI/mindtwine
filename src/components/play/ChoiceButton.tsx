interface Props {
  text: string
  onClick: () => void
  index: number
}

export function ChoiceButton({ text, onClick, index }: Props) {
  return (
    <button
      onClick={onClick}
      className="w-full min-h-[52px] px-5 py-3.5 bg-white/8 border border-white/12 rounded-2xl text-white/90 text-base font-medium text-left transition-all duration-200 hover:bg-violet-500/20 hover:border-violet-400/50 hover:translate-x-1 active:scale-[0.98] backdrop-blur-sm"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {text}
    </button>
  )
}
