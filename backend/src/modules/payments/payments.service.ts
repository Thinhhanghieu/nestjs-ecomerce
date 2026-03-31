import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { PaymentMethod, PaymentStatus } from '@prisma/client';

@Injectable()
export class PaymentsService {
  constructor(private prisma: PrismaService) {}

  async initiate(orderId: string, userId: string, method: PaymentMethod) {
    const order = await this.prisma.order.findFirst({
      where: { id: orderId, userId },
    });
    if (!order) throw new NotFoundException('Order not found');

    const existing = await this.prisma.payment.findUnique({
      where: { orderId },
    });
    if (existing)
      throw new BadRequestException('Payment already exists for this order');

    const payment = await this.prisma.payment.create({
      data: {
        orderId,
        method,
        status:
          method === 'COD' ? PaymentStatus.PENDING : PaymentStatus.PENDING,
        amount: order.total,
      },
    });

    // TODO: For VNPAY → build redirect URL
    // TODO: For STRIPE → create PaymentIntent
    if (method === 'COD') {
      return { payment, message: 'COD order confirmed. Pay on delivery.' };
    }

    return { payment, message: `Redirect to ${method} payment page` };
  }

  async handleVnpayCallback(query: Record<string, string>) {
    // TODO: Verify VNPAY signature, update payment status
    const transactionId = query.vnp_TransactionNo;
    const responseCode = query.vnp_ResponseCode;
    const orderId = query.vnp_TxnRef;

    const payment = await this.prisma.payment.findUnique({
      where: { orderId },
    });
    if (!payment) throw new NotFoundException('Payment not found');

    const status =
      responseCode === '00' ? PaymentStatus.SUCCESS : PaymentStatus.FAILED;

    return this.prisma.payment.update({
      where: { orderId },
      data: {
        status,
        transactionId,
        gatewayResponse: query,
        paidAt: status === PaymentStatus.SUCCESS ? new Date() : null,
      },
    });
  }

  async getByOrder(orderId: string, userId: string) {
    const order = await this.prisma.order.findFirst({
      where: { id: orderId, userId },
    });
    if (!order) throw new NotFoundException('Order not found');
    return this.prisma.payment.findUnique({
      where: { orderId },
      include: { logs: true },
    });
  }
}
