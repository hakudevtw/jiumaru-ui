'use client';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@tegaki-ui/react';

export default function Example() {
  return (
    <Tabs defaultValue="info" style={{ maxWidth: 420 }}>
      <TabsList>
        <TabsTrigger value="info">About</TabsTrigger>
        <TabsTrigger value="stalls" disabled>
          Stalls
        </TabsTrigger>
      </TabsList>
      <TabsContent value="info">Saturday 2pm, at the east gate.</TabsContent>
      <TabsContent value="stalls">Twenty handmade stalls.</TabsContent>
    </Tabs>
  );
}
