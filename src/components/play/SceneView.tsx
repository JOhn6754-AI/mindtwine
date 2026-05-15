import type { Scene } from '@/types'
import { ChoiceButton } from './ChoiceButton'
import { usePlaySession } from '@/hooks/usePlaySession'

interface Props {
  scene: Scene
}

export function SceneView({ scene }: Props) {
  const goToScene = usePlaySession((s) => s.goToScene)

  return (
    <div
      className="absolute inset-0 flex flex-col justify-end animate-fade-in"
      style={
        scene.imageBase64
          ? { backgroundImage: `url(${scene.imageBase64})`, backgroundSize: 'cover', backgroundPosition: 'center' }
          : { background: 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)' }
      }
    >
      {/* Vignette gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 px-6 pb-10 pt-20 max-w-2xl mx-auto w-full">
        <p className="text-[11px] font-semibold tracking-widest uppercase text-white/40 mb-3">
          {scene.title}
        </p>

        {scene.narrativeText && (
          <div className="bg-black/30 backdrop-blur-sm rounded-2xl px-5 py-4 mb-6 border border-white/8">
            <p className="text-white/90 text-base leading-relaxed whitespace-pre-wrap">
              {scene.narrativeText}
            </p>
          </div>
        )}

        {scene.choices.length > 0 ? (
          <div className="flex flex-col gap-3">
            {scene.choices.map((choice, i) => (
              <ChoiceButton
                key={choice.id}
                text={choice.text}
                index={i}
                onClick={() => {
                  if (choice.targetSceneId) goToScene(choice.targetSceneId)
                }}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-white/50 text-sm italic">The story ends here.</p>
          </div>
        )}
      </div>
    </div>
  )
}
