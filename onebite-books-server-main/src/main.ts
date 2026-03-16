import { ValidationPipe } from '@nestjs/common';
import { HttpAdapterHost, NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { SwaggerTheme, SwaggerThemeNameEnum } from 'swagger-themes';
import { AppModule } from './app.module';

import { ClassValidatorException } from './util/class-validator-exeption';
import { PrismaClientExceptionFilter } from './util/prisma-client-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors(); //https://velog.io/@kwontae1313/NestJS-CORS
  app.use((req, res, next) => { //요청 객체(req)의 헤더에 content-type을 application/json으로 설정하고 다음 단계로 진행
    req.headers['content-type'] = 'application/json';
    next();
  });

  app.useGlobalPipes( //https://velog.io/@wngud4950/NestJS-Validation-Pipe-%EC%A0%81%EC%9A%A9%EA%B8%B0
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      exceptionFactory: (errors) => new ClassValidatorException(errors),
    }),
  );

  const { httpAdapter } = app.get(HttpAdapterHost);
  app.useGlobalFilters(new PrismaClientExceptionFilter(httpAdapter));

  const config = new DocumentBuilder()
    .setTitle('ONEBITE BOOKS API')
    .setDescription(`한입 도서몰 API 서버 문서입니다.`)
    .setVersion('1.0')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  const theme = new SwaggerTheme();
  const options = {
    explorer: false,
    customCss: theme.getBuffer(SwaggerThemeNameEnum.ONE_DARK),
  };
  SwaggerModule.setup(`api`, app, document, options);

  await app.listen(12345);
}
bootstrap();
