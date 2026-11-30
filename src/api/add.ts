function add(a: number, b: number): number {
  return a + b
}

export function handle(body: string): Promise<string> {
  const { a, b } = JSON.parse(body) as { a: number; b: number }
  return Promise.resolve(JSON.stringify({ result: add(a, b) }))
}
