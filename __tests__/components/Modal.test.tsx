import { render, screen } from '@testing-library/react'
import Modal from '@/components/Modal'
import { ModalProvider } from '@/context/ModalContext'

// Simple mock for NextAuth useSession hook
jest.mock('next-auth/react', () => ({
  useSession: () => ({ data: null, status: 'unauthenticated' })
}))

describe('Modal Component', () => {
  it('does not render until opened', () => {
    // When the provider is initialized, the Modal is closed by default
    render(
      <ModalProvider>
        <Modal />
      </ModalProvider>
    )

    // Ensure play button does not exist yet (meaning Modal is closed)
    expect(screen.queryByText('Play')).not.toBeInTheDocument()
  })
})
