export type Step = { values: number[]; active: number[]; message: string; sorted?: number[] }

export function bubbleSortSteps(input: number[]): Step[] {
  const a = [...input]
  const steps: Step[] = [{ values: [...a], active: [], message: 'Ready. Press Play or Next Step to begin.' }]
  for (let i = 0; i < a.length - 1; i++) {
    let swapped = false
    for (let j = 0; j < a.length - i - 1; j++) {
      steps.push({ values: [...a], active: [j, j + 1], message: `Compare ${a[j]} and ${a[j + 1]}.` })
      if (a[j] > a[j + 1]) {
        ;[a[j], a[j + 1]] = [a[j + 1], a[j]]
        swapped = true
        steps.push({ values: [...a], active: [j, j + 1], message: `Swap them: ${a[j]} and ${a[j + 1]}.` })
      }
    }
    if (!swapped) break
  }
  steps.push({ values: [...a], active: [], message: 'Sorting complete!', sorted: [...a] })
  return steps
}

export function linearSearchSteps(input: number[], target: number): Step[] {
  const steps: Step[] = [{ values: [...input], active: [], message: `Searching for ${target}.` }]
  for (let i = 0; i < input.length; i++) {
    steps.push({ values: [...input], active: [i], message: `Check index ${i}: ${input[i]}.` })
    if (input[i] === target) {
      steps.push({ values: [...input], active: [i], message: `Found ${target} at index ${i}!` })
      return steps
    }
  }
  steps.push({ values: [...input], active: [], message: `${target} was not found.` })
  return steps
}

export function binarySearchSteps(input: number[], target: number): Step[] {
  const a = [...input].sort((x, y) => x - y)
  const steps: Step[] = [{ values: [...a], active: [], message: 'Binary Search needs sorted data. Input has been sorted.' }]
  let left = 0, right = a.length - 1
  while (left <= right) {
    const mid = Math.floor((left + right) / 2)
    steps.push({ values: [...a], active: [left, mid, right], message: `Range ${left}–${right}; inspect middle value ${a[mid]}.` })
    if (a[mid] === target) {
      steps.push({ values: [...a], active: [mid], message: `Found ${target} at index ${mid} in the sorted array!` })
      return steps
    }
    if (a[mid] < target) left = mid + 1
    else right = mid - 1
  }
  steps.push({ values: [...a], active: [], message: `${target} was not found.` })
  return steps
}
