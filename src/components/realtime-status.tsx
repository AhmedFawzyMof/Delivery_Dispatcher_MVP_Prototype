"use client"

import { useRealtime } from "@/lib/realtime-context"
import { Badge } from "@/components/ui/badge"
import { Wifi } from "lucide-react"

export function RealtimeStatus() {
  const { systemStats } = useRealtime()

  return (
    <div className="flex items-center gap-2 text-sm">
      <Wifi className="w-4 h-4 text-green-500" />
      <Badge variant="outline" className="bg-green-50 text-green-700">
        Live
      </Badge>
      <span className="text-muted-foreground">
        {systemStats.activeOrders} active • {systemStats.onlineDrivers} drivers online
      </span>
    </div>
  )
}
