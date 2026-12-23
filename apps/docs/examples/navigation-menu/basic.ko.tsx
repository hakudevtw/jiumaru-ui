'use client';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuTrigger,
} from '@tegaki-ui/react';

export default function Example() {
  return (
    <NavigationMenu aria-label="상점">
      <NavigationMenuItem>
        <NavigationMenuTrigger>굿즈</NavigationMenuTrigger>
        <NavigationMenuContent>
          <NavigationMenuLink href="#">스티커</NavigationMenuLink>
          <NavigationMenuLink href="#">엽서</NavigationMenuLink>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink active href="#">
          소개
        </NavigationMenuLink>
      </NavigationMenuItem>
    </NavigationMenu>
  );
}
