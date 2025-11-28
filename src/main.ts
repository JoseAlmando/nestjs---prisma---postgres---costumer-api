import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  console.log('PORT', process.env.PORT);
  const config = new DocumentBuilder()
    .setTitle('Costumer API')
    .setDescription('The costumer API description')
    .setVersion('1.0')
    .addTag('costumer')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('', app, documentFactory);
  SwaggerModule.setup('/', app, documentFactory);
  SwaggerModule.setup('/docs', app, documentFactory);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
