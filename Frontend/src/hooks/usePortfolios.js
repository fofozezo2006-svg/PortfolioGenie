import { useCallback, useEffect, useState } from 'react'
import { deletePortfolio, getUserPortfolios } from '../services/portfolioService.js'

export function usePortfolios() {
  const [portfolios, setPortfolios] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = useCallback(
    () =>
      getUserPortfolios()
        .then((data) => {
          setPortfolios(data)
          setError(null)
        })
        .catch((err) => setError(err))
        .finally(() => setLoading(false)),
    [],
  )

  useEffect(() => {
    load()
  }, [load])

  const refetch = useCallback(() => {
    setLoading(true)
    setError(null)
    return load()
  }, [load])

  // Throws on failure so the caller can show the message.
  const handleDeletePortfolio = useCallback(async (portfolioId) => {
    await deletePortfolio(portfolioId)
    setPortfolios((current) => current.filter((item) => item.id !== portfolioId))
  }, [])

  return { portfolios, loading, error, refetch, handleDeletePortfolio }
}
