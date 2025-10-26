import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: ['error', 'warn', 'log', 'debug', 'verbose'],
  });
  
  // Enable CORS with security headers
  app.enableCors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  // Global validation pipe with detailed error messages
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
      errorHttpStatusCode: 422,
    }),
  );

  // Global exception filter
  app.useGlobalFilters(new HttpExceptionFilter());

  // API prefix
  app.setGlobalPrefix('api', {
    exclude: ['health'],
  });

  const port = process.env.PORT || 4000;
  await app.listen(port);
  
  console.log('\n╔═══════════════════════════════════════════════════════════════╗');
  console.log('║                    🚀 TechBlog Backend API                    ║');
  console.log('╠═══════════════════════════════════════════════════════════════╣');
  console.log(`║  Server running on: http://localhost:${port}                     ║`);
  console.log(`║  API Endpoint:      http://localhost:${port}/api                 ║`);
  console.log(`║  Environment:       ${process.env.NODE_ENV || 'development'}                         ║`);
  console.log('╚═══════════════════════════════════════════════════════════════╝\n');
}
bootstrap();

