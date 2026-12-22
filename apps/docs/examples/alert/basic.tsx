'use client';
import { Alert, AlertDescription, AlertTitle } from '@tegaki-ui/react';

export default function Example() {
  return (
    <div style={{ display: 'grid', gap: 12, maxWidth: 360 }}>
      <Alert>
        <AlertTitle>Heads up</AlertTitle>
        <AlertDescription>The market opens at 2pm.</AlertDescription>
      </Alert>
      <Alert type="error">
        <AlertTitle>Payment failed</AlertTitle>
        <AlertDescription>Check the card number and try again.</AlertDescription>
      </Alert>
    </div>
  );
}
