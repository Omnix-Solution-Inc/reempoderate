import type { Metadata } from 'next'
import { BlogIndex } from '@/components/blog/BlogIndex'

export const metadata: Metadata = {
  title: 'Blog · ReEmpodérate',
  description:
    'Conversaciones honestas sobre dinero, coherencia, decisiones y coaching ontológico. El blog de ReEmpodérate, escrito por Marie Barbetti.',
}

export default function BlogPage() {
  return <BlogIndex />
}
