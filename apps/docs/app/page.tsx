import {
  Avatar,
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  Card,
  CardDescription,
  CardTitle,
  Input,
  Label,
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  Separator,
  StickyNote,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tape,
  Textarea,
} from '@tegaki-ui/react';
import Link from 'next/link';
import { Demos } from '../components/demos';
import { ThemePanel } from '../components/theme-panel';

const VARIANTS = [
  ['primary', '主要按鈕'],
  ['outline', '外框'],
  ['secondary', '次要'],
  ['destructive', '刪除'],
  ['ghost', '幽靈'],
  ['link', '連結'],
] as const;

const BADGES = [
  ['primary', '新品'],
  ['secondary', '熱門'],
  ['outline', '已完成'],
  ['destructive', '過期'],
] as const;

export default function Page() {
  return (
    <main>
      <h1>tegaki-ui</h1>
      <p>
        <Link href="/icons">Icon library →</Link>
      </p>
      <ThemePanel />
      {([1, 2, 3] as const).map((rough) => (
        <section key={rough}>
          <h2>粗糙度 {rough}</h2>
          <div className="row">
            {VARIANTS.map(([variant, label]) => (
              <Button key={variant} variant={variant} rough={rough}>
                {label}
              </Button>
            ))}
          </div>
          <div className="row">
            {VARIANTS.slice(0, 3).flatMap(([variant]) =>
              (['sm', 'default', 'lg'] as const).map((size) => (
                <Button key={variant + size} variant={variant} size={size} rough={rough}>
                  {{ sm: '小', default: '中', lg: '大' }[size]}按鈕
                </Button>
              )),
            )}
          </div>
          <div className="fields">
            <Label htmlFor={`email-${rough}`}>電子郵件</Label>
            <Input id={`email-${rough}`} type="email" placeholder="you@example.com" rough={rough} />
            <Label htmlFor={`bio-${rough}`}>自我介紹</Label>
            <Textarea id={`bio-${rough}`} placeholder="寫點什麼" rough={rough} />
          </div>
          <Card rough={rough} style={{ maxWidth: 340 }}>
            <CardTitle>週末市集</CardTitle>
            <CardDescription>星期六下午兩點，公園東側入口。</CardDescription>
          </Card>
        </section>
      ))}
      <h2>分隔線</h2>
      {(['solid', 'dashed', 'dotted'] as const).map((variant) => (
        <Separator key={variant} variant={variant} style={{ maxWidth: 340, margin: '20px 0' }} />
      ))}
      <div className="row">
        左<Separator orientation="vertical" />中
        <Separator orientation="vertical" variant="dashed" />右
      </div>
      <h2>標籤</h2>
      {([1, 2, 3] as const).map((rough) => (
        <div key={rough} className="row">
          {BADGES.map(([variant, label]) => (
            <Badge key={variant} variant={variant} rough={rough}>
              {label}
            </Badge>
          ))}
          <Badge rough={rough}>99+</Badge>
        </div>
      ))}
      <h2>頭像</h2>
      <div className="row">
        {([1, 2, 3] as const).map((rough) => (
          <Avatar key={rough} alt="小明" rough={rough} />
        ))}
        <Avatar alt="阿華" />
      </div>
      <h2>便利貼與膠帶</h2>
      <p>
        膠帶放在 <code>position: relative</code> 的容器裡，用 <code>position</code> 選位置，用{' '}
        <code>--sk-tape-size</code> 調寬度（預設
        76px）。顏色固定，只有兩款黑底膠帶在深色模式會反轉。不放 <code>Tape</code>{' '}
        就沒有膠帶。膠帶會凸出容器邊緣約三分之一個膠帶寬，容器外要留這個空間，否則窄螢幕可能出現橫向捲動。
      </p>
      <div className="row taped">
        {([1, 2, 3] as const).map((rough) => (
          <StickyNote key={rough} rough={rough}>
            <Tape variant={rough} position="top" />
            <h3>記得</h3>
            <p>買顏料、回信、整理素材資料夾。</p>
          </StickyNote>
        ))}
      </div>
      <div className="taped">
        <Card style={{ maxWidth: 340 }}>
          <Tape />
          <Tape variant={2} position="bottom-right" />
          <CardTitle>週末市集</CardTitle>
          <CardDescription>星期六下午兩點，公園東側入口。</CardDescription>
        </Card>
      </div>
      <h2>麵包屑</h2>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href="/" />}>首頁</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>週末市集</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <h2>分頁</h2>
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#page-1" />
          </PaginationItem>
          {[1, 2, 3].map((n) => (
            <PaginationItem key={n}>
              <PaginationLink href={`#page-${n}`} isActive={n === 2}>
                {n}
              </PaginationLink>
            </PaginationItem>
          ))}
          <PaginationItem>
            <PaginationNext href="#page-3" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
      <h2>表格</h2>
      <div style={{ maxWidth: 420 }}>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>攤位</TableHead>
              <TableHead>內容</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>A1</TableCell>
              <TableCell>手作明信片</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>A2</TableCell>
              <TableCell>二手書</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
      <Demos />
      <h2>手繪做不到的參數</h2>
      <ul>
        <li>便利貼：粗糙度只有 1、2 兩種圖，3 和 2 一樣。</li>
        <li>幽靈、連結按鈕沒有外框，粗糙度看不出差別。</li>
        <li>分隔線沒有粗糙度，只能選實線、虛線、點線。</li>
        <li>滑桿只有水平方向。</li>
        <li>側邊欄只能從左右滑出。</li>
        <li>膠帶顏色固定。</li>
        <li>
          多行輸入框的 <code>rows</code> 是最小高度，內容變多會自己長高。
        </li>
      </ul>
    </main>
  );
}
