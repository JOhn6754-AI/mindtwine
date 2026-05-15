const MAX_DIMENSION = 1280
const JPEG_QUALITY = 0.85
const WARN_SIZE_BYTES = 300 * 1024

export interface ImageUploadResult {
  base64: string
  oversized: boolean
}

export function useImageUpload() {
  const processFile = (file: File): Promise<ImageUploadResult> => {
    return new Promise((resolve, reject) => {
      if (!file.type.startsWith('image/') && !file.name.toLowerCase().endsWith('.heic')) {
        reject(new Error('Not an image file'))
        return
      }

      const reader = new FileReader()
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string
        const img = new Image()
        img.onload = () => {
          const canvas = document.createElement('canvas')
          const ratio = Math.min(MAX_DIMENSION / img.width, MAX_DIMENSION / img.height, 1)
          canvas.width = Math.round(img.width * ratio)
          canvas.height = Math.round(img.height * ratio)
          const ctx = canvas.getContext('2d')!
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
          const base64 = canvas.toDataURL('image/jpeg', JPEG_QUALITY)
          const sizeBytes = Math.round((base64.length * 3) / 4)
          resolve({ base64, oversized: sizeBytes > WARN_SIZE_BYTES })
        }
        img.onerror = () => reject(new Error('Failed to load image'))
        img.src = dataUrl
      }
      reader.onerror = () => reject(new Error('Failed to read file'))

      // HEIC files can't always be previewed; try loading via object URL as fallback
      if (file.name.toLowerCase().endsWith('.heic')) {
        const url = URL.createObjectURL(file)
        const img = new Image()
        img.onload = () => {
          URL.revokeObjectURL(url)
          const canvas = document.createElement('canvas')
          const ratio = Math.min(MAX_DIMENSION / img.width, MAX_DIMENSION / img.height, 1)
          canvas.width = Math.round(img.width * ratio)
          canvas.height = Math.round(img.height * ratio)
          canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height)
          resolve({ base64: canvas.toDataURL('image/jpeg', JPEG_QUALITY), oversized: false })
        }
        img.onerror = () => {
          URL.revokeObjectURL(url)
          // Return placeholder for unsupported HEIC
          resolve({ base64: '', oversized: false })
        }
        img.src = url
        return
      }

      reader.readAsDataURL(file)
    })
  }

  return { processFile }
}
