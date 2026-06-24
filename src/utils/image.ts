/**
 * Converts a Blob or File object to a Base64 string.
 */
export function fileToBase64(file: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = (error) => reject(error)
  })
}

/**
 * Fetches an image from a URL, resizes it if needed, and returns it as a Base64 string.
 * Falls back to the original URL if fetching fails due to CORS or network issues.
 */
export async function githubAvatarToBase64(url: string): Promise<string> {
  try {
    // Request a smaller size from GitHub to optimize localStorage storage
    const optimizedUrl = url.includes('?') ? `${url}&s=150` : `${url}?s=150`
    
    const response = await fetch(optimizedUrl)
    if (!response.ok) throw new Error('Network response was not ok')
    
    const blob = await response.blob()
    return await fileToBase64(blob)
  } catch (error) {
    console.warn('Could not convert GitHub avatar to Base64 (likely CORS or network). Using raw URL instead:', error)
    return url
  }
}

