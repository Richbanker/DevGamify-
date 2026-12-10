import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { QuestForm } from './QuestForm'

describe('QuestForm', () => {
  it('clears an invalid XP error when the difficulty supplies a valid default', async () => {
    const onSubmit = vi.fn()
    render(<QuestForm initial={{ title: 'Test quest' }} onSubmit={onSubmit} />)
    const xp = screen.getByRole('spinbutton', { name: 'XP' })
    fireEvent.change(xp, { target: { value: '0' } })
    fireEvent.click(screen.getByRole('button', { name: 'Сохранить' }))
    expect(await screen.findByText('XP должно быть целым числом не меньше 1')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()

    fireEvent.change(screen.getByLabelText('Сложность'), { target: { value: 'hard' } })
    expect(xp).toHaveValue(60)
    await waitFor(() => expect(xp).toHaveAttribute('aria-invalid', 'false'))
    expect(screen.queryByText('XP должно быть целым числом не меньше 1')).not.toBeInTheDocument()
  })
})
