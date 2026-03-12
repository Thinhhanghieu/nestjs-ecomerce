"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../database/prisma.service");
const client_1 = require("@prisma/client");
let PaymentsService = class PaymentsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async initiate(orderId, userId, method) {
        const order = await this.prisma.order.findFirst({ where: { id: orderId, userId } });
        if (!order)
            throw new common_1.NotFoundException('Order not found');
        const existing = await this.prisma.payment.findUnique({ where: { orderId } });
        if (existing)
            throw new common_1.BadRequestException('Payment already exists for this order');
        const payment = await this.prisma.payment.create({
            data: {
                orderId,
                method,
                status: method === 'COD' ? client_1.PaymentStatus.PENDING : client_1.PaymentStatus.PENDING,
                amount: order.total,
            },
        });
        if (method === 'COD') {
            return { payment, message: 'COD order confirmed. Pay on delivery.' };
        }
        return { payment, message: `Redirect to ${method} payment page` };
    }
    async handleVnpayCallback(query) {
        const transactionId = query.vnp_TransactionNo;
        const responseCode = query.vnp_ResponseCode;
        const orderId = query.vnp_TxnRef;
        const payment = await this.prisma.payment.findUnique({ where: { orderId } });
        if (!payment)
            throw new common_1.NotFoundException('Payment not found');
        const status = responseCode === '00' ? client_1.PaymentStatus.SUCCESS : client_1.PaymentStatus.FAILED;
        return this.prisma.payment.update({
            where: { orderId },
            data: {
                status,
                transactionId,
                gatewayResponse: query,
                paidAt: status === client_1.PaymentStatus.SUCCESS ? new Date() : null,
            },
        });
    }
    async getByOrder(orderId, userId) {
        const order = await this.prisma.order.findFirst({ where: { id: orderId, userId } });
        if (!order)
            throw new common_1.NotFoundException('Order not found');
        return this.prisma.payment.findUnique({
            where: { orderId },
            include: { logs: true },
        });
    }
};
exports.PaymentsService = PaymentsService;
exports.PaymentsService = PaymentsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PaymentsService);
//# sourceMappingURL=payments.service.js.map