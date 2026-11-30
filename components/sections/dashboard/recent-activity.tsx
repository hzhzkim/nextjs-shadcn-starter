import { formatDate, formatNumber } from "@/lib/format"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

type Status = "완료" | "처리중" | "취소"

// TODO: 실제 데이터로 바꾸세요. (고정 날짜를 써서 정적 렌더링을 유지합니다)
const orders: {
  id: string
  customer: string
  amount: number
  status: Status
  date: string
}[] = [
  { id: "ORD-1005", customer: "김민준", amount: 125000, status: "완료", date: "2026-11-30T09:24:00+09:00" },
  { id: "ORD-1004", customer: "이서연", amount: 48000, status: "처리중", date: "2026-11-29T17:02:00+09:00" },
  { id: "ORD-1003", customer: "박지호", amount: 320000, status: "완료", date: "2026-11-29T11:45:00+09:00" },
  { id: "ORD-1002", customer: "최수아", amount: 15000, status: "취소", date: "2026-11-28T20:10:00+09:00" },
  { id: "ORD-1001", customer: "정도윤", amount: 89000, status: "완료", date: "2026-11-28T08:33:00+09:00" },
]

const statusVariant: Record<Status, "default" | "secondary" | "destructive"> = {
  완료: "default",
  처리중: "secondary",
  취소: "destructive",
}

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>최근 주문</CardTitle>
        <CardDescription>최근 5건의 주문 내역입니다.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>주문번호</TableHead>
              <TableHead>고객</TableHead>
              <TableHead>상태</TableHead>
              <TableHead className="hidden sm:table-cell">일시</TableHead>
              <TableHead className="text-right">금액</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-medium">{order.id}</TableCell>
                <TableCell>{order.customer}</TableCell>
                <TableCell>
                  <Badge variant={statusVariant[order.status]}>
                    {order.status}
                  </Badge>
                </TableCell>
                <TableCell className="hidden text-muted-foreground sm:table-cell">
                  {formatDate(order.date)}
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {formatNumber(order.amount)}원
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
