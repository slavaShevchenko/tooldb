import { routes } from './routes'

export const navigation = [
  // Каталог /tools отключён — пункт убран из хедера и футера.
  // {
  //   label: 'Tools',
  //   to: routes.tools(),
  // },
  {
    label: 'Categories',
    to: routes.categories(),
  },
  {
    label: 'Alternatives',
    to: routes.alternatives(),
  },
  {
    label: 'Comparisons',
    to: routes.comparisons(),
  },
  {
    label: 'Blog',
    to: routes.blog(),
  },
] as const
