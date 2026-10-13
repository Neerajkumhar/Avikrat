import { useAsync } from './useAsync'
import { getBenchmarks, getBenchmarksByCategory } from '../services/benchmarks'
import type { AsyncState, Benchmark, BenchmarkCategory } from '../types'

export function useBenchmarks(
  category?: BenchmarkCategory,
): AsyncState<Benchmark[]> {
  return useAsync<Benchmark[]>(
    () => (category ? getBenchmarksByCategory(category) : getBenchmarks()),
    [category],
  )
}
