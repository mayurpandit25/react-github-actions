
import { render, screen, cleanup } from '@testing-library/react'
import { test, expect, afterEach } from 'vitest'
import '@testing-library/jest-dom/vitest'
import App from './App'

afterEach(() => {
  cleanup()
})

test('renders DevOps Engineers heading', () => {
  render(<App />)

  expect(
    screen.getByRole('heading', {
      level: 1,
      name: /hello cloud & devops engineers/i
    })
  ).toBeInTheDocument()
})

test('renders GitHub Actions heading', () => {
  render(<App />)

  expect(
    screen.getByRole('heading', {
      level: 2,
      name: /welcome to github actions/i
    })
  ).toBeInTheDocument()
})

