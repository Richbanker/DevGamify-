import { afterEach, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { AppLayout } from './AppLayout'
import { QuestsPage } from '../../pages/quests/QuestsPage'

vi.mock('../../shared/ui/ThemeSwitch', () => ({ ThemeSwitch: () => null }))

afterEach(cleanup)

it('keeps global shortcuts out of the quest dialog and restores focus on Escape', () => {
  render(
    <MemoryRouter initialEntries={['/quests']} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/quests" element={<QuestsPage />} />
        </Route>
      </Routes>
    </MemoryRouter>
  )
  const opener = screen.getByRole('button', { name: 'Добавить' })
  opener.focus()
  fireEvent.click(opener)
  const quest = screen.getByRole('dialog', { name: 'Новый квест' })
  fireEvent.keyDown(quest, { key: 'k', ctrlKey: true })
  fireEvent.keyDown(quest, { key: 'k', metaKey: true })
  expect(screen.getAllByRole('dialog')).toEqual([quest])

  fireEvent.keyDown(quest, { key: 'Escape', isComposing: true })
  expect(quest).toBeInTheDocument()
  fireEvent.keyDown(quest, { key: 'Escape' })
  expect(quest).not.toBeInTheDocument()
  expect(opener).toHaveFocus()

  fireEvent.keyDown(opener, { key: 'k', ctrlKey: true })
  const palette = screen.getByRole('dialog', { name: /Поиск по квестам/ })
  fireEvent.keyDown(palette, { key: 'Escape' })
  expect(palette).not.toBeInTheDocument()
  expect(opener).toHaveFocus()
})
