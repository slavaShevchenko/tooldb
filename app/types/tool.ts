import type { ToolCategory } from '~/constants/tool-categories'
import type { ToolContent } from '~/types/toolContent'
import type { LucideIcon } from '~/types/lucideIcons'

export interface ToolFeature {
  title: string
  description: string
  icon: LucideIcon
}

export interface Tool {
  id: string
  slug: string

  name: string
  tagline: string
  description: string

  logo: string

  website: string
  affiliateUrl: string | null

  categories: ToolCategory[]
  tags: string[]

  pricingDescription: string

  featured: boolean

  lastUpdated: string

  features?: ToolFeature[]
  platforms?: string[]
  highlights?: string[]
  check: string
  status?: 'Discontinued' | 'Legacy' | 'Check availability'
}

export type ToolDetails = Tool & {
  content?: ToolContent
}
