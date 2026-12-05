import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { RichText as LexicalRichText } from '@payloadcms/richtext-lexical/react'

import { cn } from '@/lib/utils'

type RichTextProps = {
  data: SerializedEditorState | null | undefined
  className?: string
}

export function RichText({ data, className }: RichTextProps) {
  if (!data) return null
  return (
    <LexicalRichText
      data={data}
      disableContainer={false}
      className={cn('flex flex-col gap-4 text-[17px] leading-[27px] [&_a]:text-accent [&_a]:underline', className)}
    />
  )
}
