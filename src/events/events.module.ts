import { Module } from '@nestjs/common';
import { RabbitmqService } from './rabbitmq/rabbitmq.service';
import { PaymentsQueueService } from './payments-queue/payments-queue.service';
import { PaymentConsumerService } from './payment-consumer/payment-consumer.service';

@Module({
  providers: [RabbitmqService, PaymentsQueueService, PaymentConsumerService],
  exports: [RabbitmqService, PaymentsQueueService, PaymentConsumerService],
})
export class EventsModule {}
