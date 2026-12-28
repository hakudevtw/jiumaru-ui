'use client';
import {
  Badge,
  Button,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@jiumaru-ui/react';

export default function Example() {
  return (
    <Card style={{ maxWidth: 380 }}>
      <CardHeader>
        <CardTitle>Weekend market</CardTitle>
        <CardDescription>Saturday 2pm, at the east gate</CardDescription>
        <CardAction>
          <Badge>New</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>Twenty stalls selling postcards, stickers and used books</CardContent>
      <CardFooter>
        <Button>Later</Button>
        <Button variant="primary">Join</Button>
      </CardFooter>
    </Card>
  );
}
