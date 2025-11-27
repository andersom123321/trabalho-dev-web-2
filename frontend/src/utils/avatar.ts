/**
 * Utilitários para manipulação de avatares
 */

/**
 * Constrói a URL completa do avatar a partir de uma URL relativa
 * @param avatarUrl URL relativa retornada pela API (ex: "/uploads/filename.png")
 * @returns URL completa (ex: "http://localhost:3000/uploads/filename.png") ou string vazia se não houver avatar
 */
export function buildAvatarUrl(avatarUrl?: string): string {
  if (!avatarUrl) return ''
  return `http://localhost:3000${avatarUrl}`
}

/**
 * Verifica se um avatar é uma URL base64 ou uma URL relativa
 * @param avatar String do avatar (pode ser base64 ou URL relativa)
 * @returns true se for base64, false se for URL relativa
 */
export function isBase64Avatar(avatar: string): boolean {
  return avatar.startsWith('data:image/')
}

/**
 * Constrói a URL do avatar, seja base64 ou URL relativa
 * @param avatar String do avatar (base64 ou URL relativa)
 * @returns URL completa para exibição
 */
export function getAvatarDisplayUrl(avatar?: string): string {
  if (!avatar) return ''
  
  if (isBase64Avatar(avatar)) {
    return avatar // Já é base64 completo
  }
  
  return buildAvatarUrl(avatar) // É URL relativa, construir URL completa
}
