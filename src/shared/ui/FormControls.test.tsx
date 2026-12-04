import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { Button } from './Button'
import { Switch } from './Switch'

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
