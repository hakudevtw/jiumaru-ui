import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  Avatar,
  Badge,
  Button,
  Calendar,
  Card,
  CardTitle,
  Checkbox,
  Input,
  Meter,
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  Progress,
  Radio,
  RadioGroup,
  Slider,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  type DateRange,
} from '@jiumaru-ui/react';
import { useState } from 'react';
import { say } from '../lib/demo-words';
import type { Lang } from '../lib/i18n';

const LOCALES = { 'zh-Hant': 'zh-TW', en: 'en-US', ja: 'ja-JP', ko: 'ko-KR' };
const MONTH_NAV = {
  'zh-Hant': ['上個月', '下個月'],
  en: ['Previous month', 'Next month'],
  ja: ['前の月', '次の月'],
  ko: ['이전 달', '다음 달'],
};

/** Cards a real app might have, so a change of colour or face shows on most components. */
export function ThemeSamples({ lang }: { lang: Lang }) {
  const t = say(lang);
  const [page, setPage] = useState('Goods');
  const [stay, setStay] = useState<DateRange | undefined>({
    from: new Date(2027, 0, 13),
    to: new Date(2027, 0, 16),
  });
  return (
    <>
      <div className="theme__column">
        <Card>
          <NavigationMenu aria-label={t('Shop')}>
            {['Goods', 'About'].map((name) => (
              <NavigationMenuItem key={name}>
                <NavigationMenuLink
                  href="#samples"
                  active={name === page}
                  onClick={(event) => {
                    event.preventDefault();
                    setPage(name);
                  }}
                >
                  {t(name)}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenu>
          <CardTitle>
            {t('Weekend market')} <Badge>{t('badge:New')}</Badge>
          </CardTitle>
          <Input aria-label={t('Email')} placeholder="you@example.com" />
          <div className="row">
            <Checkbox defaultChecked aria-label={t('Remind me')} />
            <Switch defaultChecked aria-label={t('Notify me')} />
          </div>
          <div className="row" style={{ justifyContent: 'flex-end' }}>
            <Button>{t('Later')}</Button>
            <Button variant="primary">{t('Join')}</Button>
          </div>
        </Card>
        <Card>
          <CardTitle>{t('Profile')}</CardTitle>
          <div className="row">
            <Avatar alt={t('Ming')} />
            <Input aria-label={t('Display name')} defaultValue={t('Ming')} />
          </div>
          <RadioGroup defaultValue="week" aria-label={t('Notify me')}>
            <label className="row">
              <Radio value="week" />
              {t('Weekly digest')}
            </label>
            <label className="row">
              <Radio value="day" />
              {t('Daily digest')}
            </label>
          </RadioGroup>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Button variant="primary">{t('Save changes')}</Button>
          </div>
        </Card>
        <Card>
          <CardTitle>{t('Common questions')}</CardTitle>
          <Accordion defaultValue={['rain']}>
            <AccordionItem value="rain">
              <AccordionTrigger>{t('What if it rains?')}</AccordionTrigger>
              <AccordionContent>{t('We move indoors, next to the east gate.')}</AccordionContent>
            </AccordionItem>
            <AccordionItem value="dog">
              <AccordionTrigger>{t('Can I bring my dog?')}</AccordionTrigger>
              <AccordionContent>{t('Yes, on a lead.')}</AccordionContent>
            </AccordionItem>
          </Accordion>
        </Card>
      </div>
      <div className="theme__column">
        <Card>
          <Tabs defaultValue="all">
            <TabsList aria-label={t('Orders')}>
              <TabsTrigger value="all">{t('All')}</TabsTrigger>
              <TabsTrigger value="sent">{t('Sent')}</TabsTrigger>
            </TabsList>
            <TabsContent value="all">{t('3 orders this week')}</TabsContent>
            <TabsContent value="sent">{t('1 order on its way')}</TabsContent>
          </Tabs>
          <Progress value={60} aria-label={t('Packing')} />
          <Slider defaultValue={40} aria-label={t('Volume')} />
          <Textarea aria-label={t('Note')} placeholder={t('Leave a note')} />
        </Card>
        <Card>
          <CardTitle>{t('Stall list')}</CardTitle>
          <Table aria-label={t('Stall list')}>
            <TableHeader>
              <TableRow>
                <TableHead>{t('Stall')}</TableHead>
                <TableHead>{t('Status')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                ['Postcards', 'Paid'],
                ['Stickers', 'Paid'],
                ['Tote bags', 'Waiting'],
              ].map(([stall, status]) => (
                <TableRow key={stall}>
                  <TableCell>{t(stall)}</TableCell>
                  <TableCell>{t(status)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <Meter label={t('Spots taken')} value={72} showValue />
        </Card>
      </div>
      <div className="theme__column">
        {/* brings its own frame; a range and the weekend show the fill, red and blue */}
        <div className="theme__month">
          <Calendar
            mode="range"
            captionLayout="label"
            selected={stay}
            onSelect={setStay}
            defaultMonth={new Date(2027, 0)}
            locale={LOCALES[lang]}
            previousLabel={MONTH_NAV[lang][0]}
            nextLabel={MONTH_NAV[lang][1]}
          />
        </div>
        <Card>
          <CardTitle>{t('Notices')}</CardTitle>
          {(
            [
              ['success', 'Payment received'],
              ['info', 'Doors close at 6pm'],
              ['warning', 'Only 3 spots left'],
              ['error', 'Payment failed'],
            ] as const
          ).map(([type, text]) => (
            <Alert key={type} type={type} rich>
              {t(text)}
            </Alert>
          ))}
          <Button variant="destructive">{t('Delete stall')}</Button>
        </Card>
      </div>
    </>
  );
}
