'use client';
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
  Progress,
  Slider,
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
    </>
  );
}
