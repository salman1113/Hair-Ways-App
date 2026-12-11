import { useEffect } from 'react'

const BASE = 'Hair Ways'

// Sets the browser tab title for a page.
export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${BASE}` : `Hair Ways Gents Beauty Parlour | Nadapuram, Kozhikode`
  }, [title])
}
