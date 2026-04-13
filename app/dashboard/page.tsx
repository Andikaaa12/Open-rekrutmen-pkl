import {
  Card,
  CardContent,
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

const dataPendaftar = [
  { nama: "Andi", email: "andi@email.com", status: "Lolos" },
  { nama: "Budi", email: "budi@email.com", status: "Proses" },
  { nama: "Citra", email: "citra@email.com", status: "Ditolak" },
]

export default function DashboardPage() {
  return (
    <div className="space-y-6">

      <h1 className="text-2xl font-bold">Dashboard</h1>

      {/* CARD STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <Card>
          <CardHeader>
            <CardTitle>Total Pendaftar</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">120</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Lolos Seleksi</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">80</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Ditolak</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">40</p>
          </CardContent>
        </Card>

      </div>

      {/* TABLE */}
      <Card>
        <CardHeader>
          <CardTitle>Data Pendaftar Terbaru</CardTitle>
        </CardHeader>

        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nama</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {dataPendaftar.map((item, index) => (
                <TableRow key={index}>
                  <TableCell>{item.nama}</TableCell>
                  <TableCell>{item.email}</TableCell>
                  <TableCell>
                    <span
                      className={`px-2 py-1 rounded text-xs ${
                        item.status === "Lolos"
                          ? "bg-green-100 text-green-700"
                          : item.status === "Ditolak"
                          ? "bg-red-100 text-red-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {item.status}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>

          </Table>
        </CardContent>
      </Card>

    </div>
  )
}