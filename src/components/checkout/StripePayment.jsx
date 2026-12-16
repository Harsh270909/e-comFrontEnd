import React from 'react'
import { Alert, AlertTitle } from '@mui/material';

export const StripePayment = () => {
  return (
        <div className='h-96 flex justify-center items-center'>
             <Alert severity="warning" variant="filled" sx={{
                                                             maxWidth: "400px",
                                                             bgcolor: "red",
                                                             color: "white" }}>
                   <AlertTitle>Stripe Method Unavailable</AlertTitle>
                          Stripe payment is unavailable. Please use another payment method.
              </Alert>
        </div>
  )
}

