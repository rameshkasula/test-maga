import * as React from 'react'

import { cn } from '@/lib/utils'

const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(function Card(
  { className, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cn('rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur', className)}
      {...props}
    />
  )
})

const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(function CardHeader(
  { className, ...props },
  ref,
) {
  return (
    <div ref={ref} className={cn('mb-4 flex flex-col gap-2', className)} {...props} />
  )
})

const CardTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(function CardTitle(
  { className, ...props },
  ref,
) {
  return (
    <h3 ref={ref} className={cn('text-lg font-semibold text-slate-900', className)} {...props} />
  )
})

const CardDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(function CardDescription(
  { className, ...props },
  ref,
) {
  return (
    <p ref={ref} className={cn('text-sm text-slate-600', className)} {...props} />
  )
})

const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(function CardContent(
  { className, ...props },
  ref,
) {
  return (
    <div ref={ref} className={cn('space-y-4', className)} {...props} />
  )
})

export { Card, CardContent, CardDescription, CardHeader, CardTitle }
