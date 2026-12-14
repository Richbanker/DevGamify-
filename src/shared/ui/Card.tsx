import type { HTMLAttributes } from 'react'
import { clsx } from 'clsx'

export function Card({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={clsx(
        'dg-card p-4',
        className
      )}
      {...rest}
    />
  )
}
