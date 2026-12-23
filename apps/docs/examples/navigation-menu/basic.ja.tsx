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
    <NavigationMenu aria-label="ショップ">
      <NavigationMenuItem>
        <NavigationMenuTrigger>グッズ</NavigationMenuTrigger>
        <NavigationMenuContent>
          <NavigationMenuLink href="#">ステッカー</NavigationMenuLink>
          <NavigationMenuLink href="#">ポストカード</NavigationMenuLink>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink active href="#">
          概要
        </NavigationMenuLink>
      </NavigationMenuItem>
    </NavigationMenu>
  );
}
