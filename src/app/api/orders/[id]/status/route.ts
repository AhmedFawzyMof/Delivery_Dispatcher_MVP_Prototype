import { type NextRequest, NextResponse } from "next/server";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const { status, driverId } = body;

    if (!status) {
      return NextResponse.json(
        { error: "Status is required" },
        { status: 400 }
      );
    }

    // In a real implementation, this would:
    // 1. Update order status in database
    // 2. Update driver's active order count
    // 3. Send notifications to restaurant and customer
    // 4. Emit real-time updates via WebSocket
    // 5. Update driver performance metrics

    const updatedOrder = {
      id,
      status,
      driverId,
      updatedAt: new Date().toISOString(),
    };

    return NextResponse.json({ success: true, order: updatedOrder });
  } catch (error) {
    console.error("Error updating order status:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
