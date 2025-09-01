"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"

interface Order {
  id: string
  restaurantId: string
  restaurantName: string
  driverId?: string
  driverName?: string
  customerName: string
  customerPhone: string
  pickupAddress: string
  deliveryAddress: string
  status: "pending" | "assigned" | "picked_up" | "in_transit" | "delivered" | "cancelled"
  priority: number
  createdAt: string
  assignedAt?: string
  estimatedDelivery?: string
}

interface Driver {
  id: string
  name: string
  status: "online" | "offline" | "busy"
  activeOrders: number
  rating: number
  location: string
  currentLocation?: { lat: number; lng: number }
}

interface RealtimeContextType {
  orders: Order[]
  drivers: Driver[]
  systemStats: {
    totalOrders: number
    activeOrders: number
    onlineDrivers: number
    avgResponseTime: number
    successRate: number
  }
  createOrder: (orderData: Partial<Order>) => void
  updateOrderStatus: (orderId: string, status: Order["status"], driverId?: string) => void
  updateDriverStatus: (driverId: string, status: Driver["status"]) => void
  assignOrderToDriver: (orderId: string, driverId: string) => void
}

const RealtimeContext = createContext<RealtimeContextType | undefined>(undefined)

export function RealtimeProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([
    {
      id: "ORD-001",
      restaurantId: "REST-001",
      restaurantName: "Mario Pizza",
      driverId: "DRV-001",
      driverName: "John Driver",
      customerName: "Alice Customer",
      customerPhone: "+1234567895",
      pickupAddress: "123 Main St, Downtown",
      deliveryAddress: "789 Broadway, Downtown",
      status: "assigned",
      priority: 3,
      createdAt: "2024-01-15T14:30:00Z",
      assignedAt: "2024-01-15T14:31:00Z",
      estimatedDelivery: "2024-01-15T15:15:00Z",
    },
    {
      id: "ORD-002",
      restaurantId: "REST-001",
      restaurantName: "Mario Pizza",
      customerName: "Bob Customer",
      customerPhone: "+1234567896",
      pickupAddress: "123 Main St, Downtown",
      deliveryAddress: "321 Park Ave, Midtown",
      status: "pending",
      priority: 2,
      createdAt: "2024-01-15T14:45:00Z",
    },
  ])

  const [drivers, setDrivers] = useState<Driver[]>([
    {
      id: "DRV-001",
      name: "John Driver",
      status: "busy",
      activeOrders: 1,
      rating: 4.8,
      location: "Downtown",
      currentLocation: { lat: 40.7128, lng: -74.006 },
    },
    {
      id: "DRV-002",
      name: "Jane Rider",
      status: "online",
      activeOrders: 0,
      rating: 4.9,
      location: "Midtown",
      currentLocation: { lat: 40.7589, lng: -74.0059 },
    },
    {
      id: "DRV-003",
      name: "Mike Wheeler",
      status: "online",
      activeOrders: 0,
      rating: 4.2,
      location: "Uptown",
      currentLocation: { lat: 40.7831, lng: -73.9712 },
    },
  ])

  const [systemStats, setSystemStats] = useState({
    totalOrders: 1247,
    activeOrders: 2,
    onlineDrivers: 2,
    avgResponseTime: 1.8,
    successRate: 94.2,
  })

  useEffect(() => {
    const interval = setInterval(() => {
      // Update system stats
      setSystemStats((prev) => ({
        ...prev,
        activeOrders: orders.filter((o) => !["delivered", "cancelled"].includes(o.status)).length,
        onlineDrivers: drivers.filter((d) => d.status !== "offline").length,
      }))

      // Simulate random order status updates
      setOrders((prevOrders) =>
        prevOrders.map((order) => {
          if (order.status === "pending" && Math.random() > 0.7) {
            const availableDriver = drivers.find((d) => d.status === "online" && d.activeOrders < 3)
            if (availableDriver) {
              return {
                ...order,
                status: "assigned" as const,
                driverId: availableDriver.id,
                driverName: availableDriver.name,
                assignedAt: new Date().toISOString(),
                estimatedDelivery: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
              }
            }
          }
          return order
        }),
      )
    }, 30000)

    return () => clearInterval(interval)
  }, [orders, drivers])

  const createOrder = (orderData: Partial<Order>) => {
    const newOrder: Order = {
      id: `ORD-${String(orders.length + 1).padStart(3, "0")}`,
      restaurantId: orderData.restaurantId || "REST-001",
      restaurantName: orderData.restaurantName || "Mario Pizza",
      customerName: orderData.customerName || "",
      customerPhone: orderData.customerPhone || "",
      pickupAddress: orderData.pickupAddress || "123 Main St, Downtown",
      deliveryAddress: orderData.deliveryAddress || "",
      status: "pending",
      priority: orderData.priority || 1,
      createdAt: new Date().toISOString(),
      ...orderData,
    }

    setOrders((prev) => [newOrder, ...prev])
    setSystemStats((prev) => ({
      ...prev,
      totalOrders: prev.totalOrders + 1,
      activeOrders: prev.activeOrders + 1,
    }))

    setTimeout(() => {
      setOrders((prevOrders) => {
        const order = prevOrders.find((o) => o.id === newOrder.id)
        if (order && order.status === "pending") {
          const availableDriver = drivers.find((d) => d.status === "online" && d.activeOrders < 3)
          if (availableDriver) {
            return prevOrders.map((o) =>
              o.id === newOrder.id
                ? {
                    ...o,
                    status: "assigned" as const,
                    driverId: availableDriver.id,
                    driverName: availableDriver.name,
                    assignedAt: new Date().toISOString(),
                  }
                : o,
            )
          }
        }
        return prevOrders
      })
    }, 120000) // 2 minutes
  }

  const updateOrderStatus = (orderId: string, status: Order["status"], driverId?: string) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id === orderId) {
          const updatedOrder = { ...order, status }
          if (driverId) {
            const driver = drivers.find((d) => d.id === driverId)
            updatedOrder.driverId = driverId
            updatedOrder.driverName = driver?.name
          }
          if (status === "assigned") {
            updatedOrder.assignedAt = new Date().toISOString()
          }
          return updatedOrder
        }
        return order
      }),
    )

    // Update driver active order count
    if (driverId) {
      setDrivers((prev) =>
        prev.map((driver) => {
          if (driver.id === driverId) {
            const activeCount = orders.filter(
              (o) => o.driverId === driverId && !["delivered", "cancelled"].includes(o.status),
            ).length
            return {
              ...driver,
              activeOrders: status === "delivered" ? Math.max(0, activeCount - 1) : activeCount + 1,
              status: activeCount >= 3 ? ("busy" as const) : ("online" as const),
            }
          }
          return driver
        }),
      )
    }
  }

  const updateDriverStatus = (driverId: string, status: Driver["status"]) => {
    setDrivers((prev) => prev.map((driver) => (driver.id === driverId ? { ...driver, status } : driver)))
  }

  const assignOrderToDriver = (orderId: string, driverId: string) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id === orderId) {
          const driver = drivers.find((d) => d.id === driverId)
          return {
            ...order,
            status: "assigned" as const,
            driverId,
            driverName: driver?.name,
            assignedAt: new Date().toISOString(),
            estimatedDelivery: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
          }
        }
        return order
      }),
    )

    setDrivers((prev) =>
      prev.map((driver) => {
        if (driver.id === driverId) {
          const newActiveCount = driver.activeOrders + 1
          return {
            ...driver,
            activeOrders: newActiveCount,
            status: newActiveCount >= 3 ? ("busy" as const) : ("online" as const),
          }
        }
        return driver
      }),
    )

    setSystemStats((prev) => ({
      ...prev,
      activeOrders: orders.filter((o) => !["delivered", "cancelled"].includes(o.status)).length,
    }))
  }

  return (
    <RealtimeContext.Provider
      value={{
        orders,
        drivers,
        systemStats,
        createOrder,
        updateOrderStatus,
        updateDriverStatus,
        assignOrderToDriver,
      }}
    >
      {children}
    </RealtimeContext.Provider>
  )
}

export function useRealtime() {
  const context = useContext(RealtimeContext)
  if (context === undefined) {
    throw new Error("useRealtime must be used within a RealtimeProvider")
  }
  return context
}
