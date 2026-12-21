'use client';
import {
  Button,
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
