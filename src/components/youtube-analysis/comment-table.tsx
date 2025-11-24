"use client"

import * as React from "react"
import { type YouTubeComment } from "@/types/youtube"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ChevronLeft, ChevronRight } from "lucide-react"

const columns: ColumnDef<YouTubeComment>[] = [
  {
    accessorKey: "author",
    header: "作者",
  },
  {
    accessorKey: "translatedText",
    header: "评论(中文)",
  },
  {
    accessorKey: "sentiment",
    header: "情感",
  },
  {
    accessorKey: "category",
    header: "分类",
  },
  {
    accessorKey: "keywords",
    header: "关键词",
    cell: ({ row }) => row.original.keywords.join(", "),
  },
  {
    accessorKey: "likeCount",
    header: "点赞数",
  },
]

interface CommentTableProps {
  data: YouTubeComment[]
}

export function CommentTable({ data }: CommentTableProps) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: {
        pageSize: 10,
      },
    },
  })

  // 生成页码数组
  const pageCount = table.getPageCount()
  const currentPage = table.getState().pagination.pageIndex + 1
  const pages = Array.from({ length: pageCount }, (_, i) => i + 1)

  return (
    <Card className="border-0 shadow-lg">
      <div className="flex flex-col h-[600px]">
        {/* 固定表头 */}
        <div className="border-b">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow
                  key={headerGroup.id}
                  className="bg-gray-50 hover:bg-gray-50"
                >
                  {headerGroup.headers.map((header) => (
                    <TableHead
                      key={header.id}
                      className="text-gray-600 font-medium py-4"
                    >
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
          </Table>
        </div>

        {/* 可滚动的表格内容 */}
        <div className="flex-1 overflow-auto">
          <Table>
            <TableBody>
              {table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  className="hover:bg-blue-50 transition-colors"
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className="py-4">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* 固定的分页控件 */}
        <div className="border-t bg-white p-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-500">
              第 {currentPage} 页，共 {pageCount} 页
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
                className="w-8 h-8 p-0"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>

              <div className="flex -space-x-px">
                {pages.map((page) => (
                  <Button
                    key={page}
                    variant={currentPage === page ? "default" : "outline"}
                    size="sm"
                    onClick={() => table.setPageIndex(page - 1)}
                    className={`rounded-none first:rounded-l-md last:rounded-r-md min-w-[2rem] ${
                      currentPage === page
                        ? "bg-blue-600 text-white hover:bg-blue-700"
                        : ""
                    }`}
                  >
                    {page}
                  </Button>
                ))}
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
                className="w-8 h-8 p-0"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
