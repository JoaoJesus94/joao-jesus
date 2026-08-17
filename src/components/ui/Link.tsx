'use client'

import { cva, cx, type VariantProps } from 'class-variance-authority'
import { type HTMLMotionProps, motion } from 'motion/react'
import NextLink, { type LinkProps as NextLinkProps } from 'next/link'
import type { RefAttributes } from 'react'

const linkCva = cva('font-heading font-medium rounded-sm', {
  variants: {
    variant: {
      button:
        'text-white dark:text-background px-9 py-3 w-max gradient-button dark:gradient-button-dark cursor-pointer',
    },
  },
})

interface LinkProps
  extends Omit<HTMLMotionProps<'a'>, keyof NextLinkProps>,
    NextLinkProps,
    RefAttributes<HTMLAnchorElement>,
    VariantProps<typeof linkCva> {}

function getAnimationScale(variant: LinkProps['variant']) {
  if (variant === 'button') return 1.1
  return 1.2
}

const MotionNextLink = motion.create(NextLink)

export function Link({ href, children, variant, className, target, rel, ...props }: LinkProps) {
  const scaling = getAnimationScale(variant)

  return (
    <MotionNextLink
      href={href}
      {...props}
      whileHover={{ scale: scaling }}
      whileFocus={{ scale: scaling }}
      className={cx(linkCva({ variant }), className)}
      target={target}
      rel={rel}
    >
      {children}
    </MotionNextLink>
  )
}
