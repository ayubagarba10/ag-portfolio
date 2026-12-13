'use client'

import { createContext, useContext } from 'react'

// The owner's name, read on the server so the menu shows it from the first paint.
const OwnerNameContext = createContext('')

export const OwnerNameProvider = OwnerNameContext.Provider
export const useOwnerName = () => useContext(OwnerNameContext)
