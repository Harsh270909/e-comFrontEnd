import { Alert, AlertTitle } from '@mui/material';
import React from 'react';


export const PaypalPayment = () => {
  return (
    <div className='h-96 flex justify-center items-center'>
         <Alert severity="warning" variant="filled" sx={{
                                                         maxWidth: "400px",
                                                         bgcolor: "red",
                                                         color: "white" 
                                                         }}>
               <AlertTitle>PayPal Method Unavailable</AlertTitle>
                      PayPal payment is unavailable. Please use another payment method.
          </Alert>
    </div>
  )
}