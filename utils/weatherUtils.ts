import {Ionicons} from '@expo/vector-icons'

export type IoniconName = keyof typeof Ionicons.glyphMap

export const getWeatherDisplay = (description: string, defaultColor: string): {name: IoniconName; color: string} => {
  const desc = description.toLowerCase()
  if (desc.includes('sun') || desc.includes('clear')) return {name: 'sunny' as const, color: '#f59e0b'}
  if (desc.includes('cloud')) return {name: 'cloudy' as const, color: '#94a3b8'}
  if (desc.includes('rain')) return {name: 'rainy' as const, color: '#3b82f6'}
  return {name: 'help-circle-outline' as const, color: defaultColor}
}