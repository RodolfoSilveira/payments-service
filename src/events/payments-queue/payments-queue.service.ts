import { Injectable, Logger } from '@nestjs/common';
import { RabbitmqService } from '../rabbitmq/rabbitmq.service';

@Injectable()
export class PaymentsQueueService {
  private readonly logger = new Logger(PaymentsQueueService.name);

  private readonly ROUTING_KEY = 'payment.order';
  private readonly EXCHANGE = 'payments';
  private readonly QUEUE_NAME = 'payment_queue';

  constructor(private readonly rabbitMQService: RabbitmqService) {}

  async consumePaymentOrders(
    callback: (message: any) => Promise<void>,
  ): Promise<void> {
    this.logger.log('📡 Setting up payment orders consumer...');

    await this.rabbitMQService.subscribeToQueue(
      this.QUEUE_NAME,
      this.EXCHANGE,
      this.ROUTING_KEY,
      callback,
    );

    this.logger.log('✅ Payment orders consumer is ready');
  }
}
