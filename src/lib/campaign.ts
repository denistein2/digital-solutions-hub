export const campaignKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id'] as const
export const campaignPattern = /^[\p{L}\p{N} ._~+/-]+$/u
export const maxCampaignLength = 100

export function campaignFromUrl(url: URL) {
  return Object.fromEntries(campaignKeys.flatMap(key => {
    const value = url.searchParams.get(key)?.trim()
    return value && value.length <= maxCampaignLength && campaignPattern.test(value) ? [[key, value]] : []
  }))
}
