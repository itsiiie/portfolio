import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
// import { DocumentBuilder } from '' 

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('My portfolio')
    .setDescription('It\'s just a lightweight backend that holds my portfolio datas')
    .setVersion('0.0')
    .addTag('Portfolio')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, documentFactory);

  await app.listen(process.env.PORT ?? 5000);

  console.log(`Le serveur est lancé sur : http://localhost:5000`)
  console.log(`Documentation swagger sur : http://localhost:5000/api/docs`)
}
bootstrap();
