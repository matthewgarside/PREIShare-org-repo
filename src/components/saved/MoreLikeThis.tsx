import { useEffect, useState } from 'react'
import { searchProperties } from '../../lib/property-search'
import type { SavedProperty } from '../../types/saved-property'

const MAX_SIMILAR = 3

type SearchStatus = 'loading' | 'ready' | 'error'

export function MoreLikeThis({ saved }: { saved: SavedProperty }) {
  const searchText = [
    saved.listing.title,
    saved.listing.description,
    saved.listing.location,
  ]
    .filter((part): part is string => typeof part === 'string' && Boolean(part.trim()))
    .join(' ')
    .slice(0, 500)
    .trim()

  const requestKey = `${saved.property_id}:${searchText}`
  const [searchState, setSearchState] = useState<{
    key: string
    status: SearchStatus
    results: { id: string; title: string }[]
  }>({
    key: requestKey,
    status: 'loading',
    results: [],
  })

  const currentSearch =
    searchState.key === requestKey
      ? searchState
      : { key: requestKey, status: 'loading' as const, results: [] }

  useEffect(() => {
    let active = true

    async function loadSimilarProperties() {
      try {
        if (!searchText) {
          throw new Error('A listing description is required.')
        }

        const matches = await searchProperties({
          data: {
            query: searchText,
            matchCount: MAX_SIMILAR + 1,
          },
        })

        const recommendations = matches
          .filter((property) => property.id !== saved.property_id)
          .slice(0, MAX_SIMILAR)

        if (active) {
          setSearchState({
            key: requestKey,
            status: 'ready',
            results: recommendations,
          })
        }
      } catch {
        if (active) {
          setSearchState({
            key: requestKey,
            status: 'error',
            results: [],
          })
        }
      }
    }

    void loadSimilarProperties()

    return () => {
      active = false
    }
  }, [requestKey, saved.property_id, searchText])

  if (currentSearch.status === 'loading') {
    return (
      <p role="status" aria-live="polite" className="text-sm text-slate-600">
        Looking for similar listings…
      </p>
    )
  }

  if (currentSearch.status === 'error') {
    return (
      <p role="alert" className="text-sm text-red-800">
        Similar listings could not be loaded. Try again later.
      </p>
    )
  }

  if (currentSearch.results.length === 0) {
    return (
      <p role="status" aria-live="polite" className="text-sm text-slate-600">
        No similar listings yet.
      </p>
    )
  }

  return (
    <section aria-labelledby="more-like-this-heading" className="space-y-3">
      <h2 id="more-like-this-heading" className="text-xl font-semibold text-slate-900">
        More like this
      </h2>
      <ul className="space-y-2">
        {currentSearch.results.map((property) => (
          <li key={property.id} className="text-sm font-medium text-slate-800">
            {property.title}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default MoreLikeThis
