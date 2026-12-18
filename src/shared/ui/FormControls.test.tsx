import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { Button } from './Button'
import { Switch } from './Switch'
import { Dialog } from './Dialog'

afterEach(cleanup)

describe('action controls inside forms', () => {
  it('does not submit a form when an ordinary action button is clicked', () => {
    const onSubmit = vi.fn((event) => event.preventDefault())
    const onClick = vi.fn()
    render(<form onSubmit={onSubmit}><Button onClick={onClick}>Preview</Button></form>)

    fireEvent.click(screen.getByRole('button', { name: 'Preview' }))
    expect(onClick).toHaveBeenCalledOnce()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('preserves an explicitly requested submit button', () => {
    const onSubmit = vi.fn((event) => event.preventDefault())
    render(<form onSubmit={onSubmit}><Button type="submit">Save</Button></form>)

    fireEvent.click(screen.getByRole('button', { name: 'Save' }))
    expect(onSubmit).toHaveBeenCalledOnce()
  })

  it('toggles a switch without submitting its surrounding form', () => {
    const onSubmit = vi.fn((event) => event.preventDefault())
    const onChange = vi.fn()
    render(<form onSubmit={onSubmit}><Switch checked={false} onChange={onChange} label="Enabled" /></form>)

    fireEvent.click(screen.getByRole('switch', { name: 'Enabled' }))
    expect(onChange).toHaveBeenCalledWith(true)
    expect(onSubmit).not.toHaveBeenCalled()
  })
})


describe('dialog keyboard focus', () => {
  it('wraps focus at both ends of a modal and skips disabled controls', () => {
    render(
      <Dialog open onClose={vi.fn()} title="Edit">
        <input aria-label="Name" />
        <button disabled>Unavailable</button>
        <button>Save</button>
      </Dialog>
    )
    const dialog = screen.getByRole('dialog', { name: 'Edit' })
    const first = screen.getByRole('button', { name: 'Закрыть диалог' })
    const last = screen.getByRole('button', { name: 'Save' })

    fireEvent.keyDown(dialog, { key: 'Tab' })
    expect(document.activeElement).toBe(first)
    fireEvent.keyDown(first, { key: 'Tab', shiftKey: true })
    expect(document.activeElement).toBe(last)
    fireEvent.keyDown(last, { key: 'Tab' })
    expect(document.activeElement).toBe(first)
  })

  it('moves focus into the dialog and restores it when closed', () => {
    const onClose = vi.fn()
    const view = (open: boolean) => (
      <>
        <button type="button">Open</button>
        <Dialog open={open} onClose={onClose} title="Edit">
          <input aria-label="Name" />
        </Dialog>
      </>
    )
    const { rerender } = render(view(false))
    const trigger = screen.getByRole('button', { name: 'Open' })
    trigger.focus()
    rerender(view(true))
    expect(document.activeElement).toBe(screen.getByRole('dialog', { name: 'Edit' }))
    rerender(view(false))
    expect(document.activeElement).toBe(trigger)
  })
})
