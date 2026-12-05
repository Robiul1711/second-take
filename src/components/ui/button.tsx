import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import * as React from 'react'

import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-[4px] border text-sm font-medium tracking-[0.1px] whitespace-nowrap transition-colors disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'border-accent bg-accent px-6 py-3 text-paper hover:border-accent-hover hover:bg-accent-hover',
        outline: 'border-line bg-paper px-4 py-3 text-ink hover:border-ink',
        ghost: 'border-transparent px-2 text-ink hover:text-accent',
      },
    },
    defaultVariants: { variant: 'primary' },
  },
)

type ButtonProps = React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }

export function Button({ className, variant, asChild = false, ...props }: ButtonProps) {
  const Component = asChild ? Slot : 'button'
  return <Component className={cn(buttonVariants({ variant }), className)} {...props} />
}

export { buttonVariants }
