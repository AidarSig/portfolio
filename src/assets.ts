export const asset = (path: string) => import.meta.env.BASE_URL + path.replace(/^\/+/, '')

export const variants = (name: string, widths: number[]) =>
  widths.map(width => `${asset(`${name}-${width}.webp`)} ${width}w`).join(', ')
