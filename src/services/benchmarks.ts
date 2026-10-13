import { benchmarks } from '../data/benchmarks'
import type { Benchmark, BenchmarkCategory } from '../types'

export async function getBenchmarks(): Promise<Benchmark[]> {
  return benchmarks
}

export async function getBenchmarksByCategory(
  category: BenchmarkCategory,
): Promise<Benchmark[]> {
  return benchmarks.filter((benchmark) => benchmark.category === category)
}
