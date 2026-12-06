import * as React from 'react'
import { cn } from '@/lib/utils'

export const Input = React.forwardRef<
  HTMLInputElement,
  React.ComponentProps<'input'>
>(({ className, type, ...props }, ref) => {
  return (
    <input
      ref={ref}
      type={type}
      data-slot="input"
      className={cn(
        'flex h-12 w-full min-w-0 rounded-[14px] border border-black/20 bg-white px-4 py-2.5 text-[15px] text-black transition-[border-color,background-color] duration-200 placeholder:text-[#5c5c5c] hover:border-black/45 focus-visible:border-black focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-black disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    />
  )
})
Input.displayName = 'Input'
