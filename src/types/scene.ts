export interface Choice {
  id: string
  text: string
  targetSceneId: string
}

export interface Scene {
  id: string
  title: string
  imageBase64: string | null
  narrativeText: string
  choices: Choice[]
}
