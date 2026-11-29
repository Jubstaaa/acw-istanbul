import type { FieldValues, UseFormSetError } from 'react-hook-form'

import { useState } from 'react'

export function useTurnstileSubmit<Values extends FieldValues>(
    setError: UseFormSetError<Values>,
    errorMessage: string
) {
    const [token, setToken] = useState<null | string>(null)
    const [resetKey, setResetKey] = useState(0)

    const failSubmission = () => {
        setError('root', { message: errorMessage })
        setToken(null)
        setResetKey(count => count + 1)
    }

    const send = async (request: () => Promise<Response>) => {
        let response: Response
        try {
            response = await request()
        } catch {
            failSubmission()
            return false
        }
        if (!response.ok) failSubmission()
        return response.ok
    }

    return { resetKey, send, setToken, token }
}
