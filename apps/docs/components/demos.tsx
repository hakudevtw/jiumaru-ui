'use client';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
  Checkbox,
  ContextMenu,
  ContextMenuContent,
  ContextMenuTrigger,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  Form,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  Input,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
  Progress,
  Radio,
  RadioGroup,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  Sheet,
  SheetContent,
  SheetTrigger,
  Skeleton,
  Slider,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Toaster,
  ToastProvider,
  useToast,
  Toggle,
  ToggleGroup,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@tegaki-ui/react';
import { useEffect, useState } from 'react';

const ROUGH = [1, 2, 3] as const;

function RunningProgress() {
  const [value, setValue] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setValue((v) => (v >= 100 ? 0 : v + 4)), 350);
    return () => clearInterval(id);
  }, []);
  return <Progress value={value} aria-label="下載進度" style={{ maxWidth: 420 }} />;
}

export function Demos() {
  return (
    <>
      <h2>表單與錯誤訊息</h2>
      <Form style={{ maxWidth: 340 }}>
        <FieldGroup>
          <Field name="email">
            <FieldLabel>電子郵件</FieldLabel>
            <Input type="email" required placeholder="you@example.com" />
            <FieldDescription>直接按送出可以看到錯誤訊息。</FieldDescription>
            <FieldError match="valueMissing">請填電子郵件。</FieldError>
            <FieldError match="typeMismatch">電子郵件的格式不對。</FieldError>
          </Field>
          <div>
            <Button type="submit">送出</Button>
          </div>
        </FieldGroup>
      </Form>

      <h2>勾選、單選、開關</h2>
      {ROUGH.map((rough) => (
        <div className="row" key={rough}>
          <Checkbox rough={rough} aria-label="勾選框" defaultChecked />
          <Switch rough={rough} aria-label="開關" />
          <RadioGroup rough={rough} aria-label="單選" defaultValue="a">
            <Radio value="a" aria-label="選項一" />
          </RadioGroup>
          <Button rough={rough} loading>
            送出中…
          </Button>
        </div>
      ))}

      <h2>下拉選單、手風琴</h2>
      <div style={{ maxWidth: 360 }}>
        <Select
          items={[
            { value: 'apple', label: '蘋果' },
            { value: 'banana', label: '香蕉' },
          ]}
        >
          <SelectTrigger placeholder="選一種水果" aria-label="水果" />
          <SelectContent>
            <SelectItem value="apple">蘋果</SelectItem>
            <SelectItem value="banana">香蕉</SelectItem>
          </SelectContent>
        </Select>
        <Accordion>
          <AccordionItem value="ship">
            <AccordionTrigger>多久會寄出？</AccordionTrigger>
            <AccordionContent>下單後三天內寄出。</AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>

      <h2>對話框、側邊面板</h2>
      <div className="row">
        <Dialog>
          <DialogTrigger render={<Button />}>打開對話框</DialogTrigger>
          <DialogContent>
            <DialogTitle>編輯便利貼</DialogTitle>
            <DialogDescription>改好之後按 × 關閉。</DialogDescription>
          </DialogContent>
        </Dialog>
        <Sheet>
          <SheetTrigger render={<Button />}>打開側邊面板</SheetTrigger>
          <SheetContent>
            <DialogTitle>購物車</DialogTitle>
            <DialogDescription>目前是空的。</DialogDescription>
          </SheetContent>
        </Sheet>
      </div>
      <h2>提示泡泡</h2>
      <div className="row">
        {(['top', 'bottom', 'right'] as const).flatMap((side) =>
          ROUGH.map((rough) => (
            <Tooltip key={side + rough}>
              <TooltipTrigger render={<Button rough={rough} />}>
                {{ top: '上', bottom: '下', right: '右' }[side]} {rough}
              </TooltipTrigger>
              <TooltipContent side={side} rough={rough}>
                儲存到雲端
              </TooltipContent>
            </Tooltip>
          )),
        )}
      </div>
      <h2>彈出框與選單</h2>
      <div className="row">
        {ROUGH.map((rough) => (
          <Popover key={rough}>
            <PopoverTrigger render={<Button rough={rough} />}>彈出框 {rough}</PopoverTrigger>
            <PopoverContent rough={rough}>
              <PopoverTitle>通知</PopoverTitle>
              <PopoverDescription>目前沒有新通知。</PopoverDescription>
            </PopoverContent>
          </Popover>
        ))}
        {ROUGH.map((rough) => (
          <DropdownMenu key={rough}>
            <DropdownMenuTrigger render={<Button rough={rough} />}>
              選單 {rough}
            </DropdownMenuTrigger>
            <DropdownMenuContent rough={rough} align="start">
              <DropdownMenuItem>重新命名</DropdownMenuItem>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>分享</DropdownMenuSubTrigger>
                <DropdownMenuContent rough={rough} side="right" align="start">
                  <DropdownMenuItem>複製連結</DropdownMenuItem>
                  <DropdownMenuItem>寄信</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenuSub>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive">刪除</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ))}
      </div>
      <h2>切換按鈕</h2>
      {ROUGH.map((rough) => (
        <div key={rough} className="row">
          <ToggleGroup aria-label={`對齊 ${rough}`} defaultValue={['置中']}>
            {['靠左', '置中', '靠右'].map((label) => (
              <Toggle key={label} value={label} rough={rough}>
                {label}
              </Toggle>
            ))}
          </ToggleGroup>
        </div>
      ))}
      <h2>滑過小卡與右鍵選單</h2>
      <div className="row">
        <HoverCard>
          <HoverCardTrigger href="#ming">滑到小明上</HoverCardTrigger>
          <HoverCardContent>週末在公園擺攤。</HoverCardContent>
        </HoverCard>
        <ContextMenu>
          <ContextMenuTrigger style={{ padding: '24px 40px', border: '1px dashed' }}>
            在這裡按右鍵
          </ContextMenuTrigger>
          <ContextMenuContent>
            <DropdownMenuItem>重新命名</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">刪除</DropdownMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      </div>
      <h2>進度條</h2>
      {ROUGH.map((rough) => (
        <Progress
          key={rough}
          rough={rough}
          value={rough * 30}
          aria-label={`上傳進度 ${rough}`}
          style={{ maxWidth: 420, margin: '14px 0' }}
        />
      ))}
      <RunningProgress />
      <Progress value={null} aria-label="處理中" style={{ maxWidth: 420, margin: '14px 0' }} />
      <h2>滑桿</h2>
      {ROUGH.map((rough) => (
        <Slider
          key={rough}
          rough={rough}
          defaultValue={rough * 25}
          aria-label={`音量 ${rough}`}
          style={{ maxWidth: 340, margin: '14px 0' }}
        />
      ))}
      <h2>頁籤</h2>
      {ROUGH.map((rough) => (
        <Tabs key={rough} rough={rough} defaultValue="info" style={{ maxWidth: 420 }}>
          <TabsList>
            <TabsTrigger value="info">市集資訊</TabsTrigger>
            <TabsTrigger value="stalls">攤位</TabsTrigger>
          </TabsList>
          <TabsContent value="info">星期六下午兩點，公園東側入口。</TabsContent>
          <TabsContent value="stalls">共有二十個手作攤位。</TabsContent>
        </Tabs>
      ))}
      <h2>載入中</h2>
      <div role="status" aria-label="載入中" style={{ display: 'flex', gap: 14, maxWidth: 320 }}>
        <Skeleton shape="circle" />
        <div style={{ display: 'grid', flex: 1, alignContent: 'center', gap: 12 }}>
          <Skeleton style={{ width: '80%' }} />
          <Skeleton style={{ width: '55%' }} />
        </div>
      </div>
      <h2>確認框</h2>
      <div className="row">
        {ROUGH.map((rough) => (
          <AlertDialog key={rough}>
            <AlertDialogTrigger render={<Button rough={rough} />}>刪除 {rough}</AlertDialogTrigger>
            <AlertDialogContent rough={rough}>
              <AlertDialogTitle>刪除這張便利貼？</AlertDialogTitle>
              <AlertDialogDescription>刪掉之後就找不回來了。</AlertDialogDescription>
              <AlertDialogFooter>
                <AlertDialogClose render={<Button rough={rough} />}>取消</AlertDialogClose>
                <AlertDialogClose render={<Button rough={rough} variant="destructive" />}>
                  確定
                </AlertDialogClose>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        ))}
      </div>
      <h2>通知</h2>
      <ToastProvider>
        <ToastButtons />
        <Toaster />
      </ToastProvider>
      <ToastProvider>
        <ToastButtons rich />
        <Toaster rich position="bottom-right" closeButton />
      </ToastProvider>
    </>
  );
}

const TOASTS = [
  ['success', '已儲存'],
  ['error', '上傳失敗'],
  ['warning', '快滿了'],
  ['info', '有新版本'],
] as const;

function ToastButtons({ rich }: { rich?: boolean }) {
  const toast = useToast();
  return (
    <div className="row">
      {TOASTS.map(([type, title]) => (
        <Button
          key={type}
          size="sm"
          onClick={() => toast.add({ type, title, description: '向上滑可以關掉。' })}
        >
          {rich ? '彩色' : ''}
          {title}
        </Button>
      ))}
    </div>
  );
}
