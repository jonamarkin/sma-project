import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Music, PlusCircle } from "lucide-react";

const composerMusic = [
  {
    id: "1",
    title: "Ode to Freedom",
    price: 15.99,
    sales: 102,
    status: "Published",
    date: "2023-01-15",
  },
  {
    id: "5",
    title: "River of Hope",
    price: 14.0,
    sales: 88,
    status: "Published",
    date: "2023-03-20",
  },
  {
    id: "8",
    title: "Christmas Lullaby",
    price: 8.5,
    sales: 150,
    status: "Published",
    date: "2023-09-10",
  },
  {
    id: "sm-009",
    title: "Echoes of the Ancestors",
    price: 17.5,
    sales: 0,
    status: "Draft",
    date: "2024-06-28",
  },
  {
    id: "sm-010",
    title: "Harmonious Unity",
    price: 16.0,
    sales: 45,
    status: "Unpublished",
    date: "2022-11-05",
  },
];

export default function ManageMusicPage() {
  return (
    <div className="container mx-auto px-4 py-12 sm:py-16">
      <Card>
        <CardHeader>
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div>
              <CardTitle className="font-headline text-3xl">
                Manage Your Music
              </CardTitle>
              <CardDescription>
                View, edit, and manage your uploaded compositions.
              </CardDescription>
            </div>
            <Button asChild>
              <Link href="/upload">
                <PlusCircle className="mr-2 h-4 w-4" />
                Upload New Music
              </Link>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead className="hidden md:table-cell">Status</TableHead>
                <TableHead className="hidden md:table-cell text-right">
                  Price
                </TableHead>
                <TableHead className="hidden sm:table-cell text-right">
                  Sales
                </TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {composerMusic.map((music) => (
                <TableRow key={music.id}>
                  <TableCell className="font-medium">
                    <p>{music.title}</p>
                    <p className="text-xs text-muted-foreground md:hidden">
                      {music.status} - ${music.price.toFixed(2)}
                    </p>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    <Badge
                      variant={
                        music.status === "Published" ? "default" : "secondary"
                      }
                    >
                      {music.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-right">
                    ${music.price.toFixed(2)}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell text-right">
                    {music.sales}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          aria-haspopup="true"
                          size="icon"
                          variant="ghost"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem>Analytics</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">
                          Unpublish
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
