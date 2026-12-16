// Page Visitor Tracker - Tracks page views and analytics on each section

'use client'

import { useEffect } from 'react'
import { trackVisit } from '../utils/analytics'

interface TrackerProps {
  page: string
  title?: string
}

export default function Tracker({ page }: TrackerProps) {
  useEffect(() => {
    trackVisit(page)
  }, [page])

  return null
}
