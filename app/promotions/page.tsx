"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Trash2 } from "lucide-react"

interface Promotion {
    id: string
    name: string
    type: 'percentage' | 'fixed'
    value: number
    code: string
    isActive: boolean
}

export default function PromotionsPage() {
    const [promotions, setPromotions] = useState<Promotion[]>([
        { id: '1', name: 'Summer Sale', type: 'percentage', value: 10, code: 'SUMMER10', isActive: true },
        { id: '2', name: 'Welcome Bonus', type: 'fixed', value: 5, code: 'WELCOME5', isActive: true },
    ])

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Promotions</h1>
                <Button>
                    <Plus className="mr-2 h-4 w-4" /> Add Promotion
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {promotions.map((promo) => (
                    <Card key={promo.id}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                {promo.name}
                            </CardTitle>
                            <div className={`px-2 py-1 rounded-full text-xs ${promo.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                {promo.isActive ? 'Active' : 'Inactive'}
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {promo.type === 'percentage' ? `${promo.value}%` : `$${promo.value}`} OFF
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">
                                Code: <span className="font-mono font-bold">{promo.code}</span>
                            </p>
                            <div className="mt-4 flex justify-end">
                                <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50">
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
