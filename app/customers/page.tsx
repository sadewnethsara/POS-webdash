"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

interface Customer {
    id: string
    name: string
    email: string
    points: number
    totalSpent: number
    lastVisit: string
}

export default function CustomersPage() {
    const [customers] = useState<Customer[]>([
        { id: '1', name: 'John Doe', email: 'john@example.com', points: 150, totalSpent: 1250.50, lastVisit: '2023-11-24' },
        { id: '2', name: 'Jane Smith', email: 'jane@example.com', points: 320, totalSpent: 3400.00, lastVisit: '2023-11-23' },
        { id: '3', name: 'Bob Johnson', email: 'bob@example.com', points: 50, totalSpent: 450.25, lastVisit: '2023-11-20' },
    ])

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Customers</h1>
                <div className="flex items-center gap-2">
                    <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            type="search"
                            placeholder="Search customers..."
                            className="pl-8 w-[300px]"
                        />
                    </div>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Customer List</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="relative w-full overflow-auto">
                        <table className="w-full caption-bottom text-sm">
                            <thead className="[&_tr]:border-b">
                                <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Name</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Email</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Points</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Total Spent</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Last Visit</th>
                                </tr>
                            </thead>
                            <tbody className="[&_tr:last-child]:border-0">
                                {customers.map((customer) => (
                                    <tr key={customer.id} className="border-b transition-colors hover:bg-muted/50">
                                        <td className="p-4 align-middle font-medium">{customer.name}</td>
                                        <td className="p-4 align-middle">{customer.email}</td>
                                        <td className="p-4 align-middle">
                                            <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary text-primary-foreground hover:bg-primary/80">
                                                {customer.points} pts
                                            </span>
                                        </td>
                                        <td className="p-4 align-middle">${customer.totalSpent.toFixed(2)}</td>
                                        <td className="p-4 align-middle">{customer.lastVisit}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
