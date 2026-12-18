import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'

type BookingContextValue = {
  isOpen: boolean
  presetService: string
  open: (service?: string) => void
  close: () => void
}

const BookingContext = createContext<BookingContextValue | null>(null)

export function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [presetService, setPresetService] = useState('')

  const open = useCallback((service?: string) => {
    setPresetService(service ?? '')
    setIsOpen(true)
  }, [])
  const close = useCallback(() => setIsOpen(false), [])

  const value = useMemo(() => ({ isOpen, presetService, open, close }), [isOpen, presetService, open, close])
  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
}

export function useBooking() {
  const ctx = useContext(BookingContext)
  if (!ctx) throw new Error('useBooking must be used inside <BookingProvider>')
  return ctx
}
