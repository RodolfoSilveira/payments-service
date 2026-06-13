import { Module } from '@nestjs/common';
import { RabbitmqService } from './rabbitmq/rabbitmq.service';
import { PaymentsQueueService } from './payments-queue/payments-queue.service';
import { PaymentConsumerService } from './payment-consumer/payment-consumer.service';
import { DlqService } from './dlq/dlq.service';
import { DlqController } from './dlq/dlq.controller';
import { MetricsController } from './metrics/metrics.controller';

@Module({
  providers: [
    RabbitmqService,
    PaymentsQueueService,
    PaymentConsumerService,
    DlqService,
  ],
  exports: [
    RabbitmqService,
    PaymentsQueueService,
    PaymentConsumerService,
    DlqService,
  ],
  controllers: [DlqController, MetricsController],
})
export class EventsModule {}
