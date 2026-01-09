import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";
import { SwaggerModule, DocumentBuilder } from "@nestjs/swagger";
import { AppModule } from "./app.module";
import { appConfig } from "./infrastructure/config/app.config";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS
  app.enableCors({
    origin: process.env.CORS_ORIGIN?.split(",") || [
      "http://localhost:3000",
      "http://localhost:3001",
      "http://localhost:5173",
    ],
    credentials: true,
  });

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
      stopAtFirstError: false,
      validationError: {
        target: false,
        value: false,
      },
    })
  );

  // Swagger configuration
  const config = new DocumentBuilder()
    .setTitle("Sistema de Gestión de Restaurante API")
    .setDescription(
      "API REST para gestión de restaurante: pedidos, reservas, menús, usuarios, reportes y facturación"
    )
    .setVersion("1.0")
    .addTag("auth", "Autenticación y autorización")
    .addTag("usuarios", "Gestión de usuarios")
    .addTag("menus", "Gestión de menús y platos")
    .addTag("reservas", "Gestión de reservas")
    .addTag("pedidos", "Gestión de pedidos")
    .addTag("facturacion", "Facturación")
    .addTag("reportes", "Reportes y estadísticas")
    .addBearerAuth(
      {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
        name: "JWT",
        description: "Enter the JWT token",
        in: "header",
      },
      "JWT-auth"
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup("docs", app, document);

  await app.listen(appConfig.port);
  console.log(`Application is running on: http://localhost:${appConfig.port}`);
  console.log(
    `Swagger documentation available at: http://localhost:${appConfig.port}/docs`
  );
}
void bootstrap();
