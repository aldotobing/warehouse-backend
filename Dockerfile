FROM node:18-alpine as frontend-build

WORKDIR /app
COPY frontend/ ./frontend/
COPY package*.json ./

WORKDIR /app/frontend

RUN npm install
RUN npm run build

FROM maven:3.9.9-eclipse-temurin-17 AS backend-build

WORKDIR /app
COPY pom.xml .
RUN mvn dependency:go-offline -B

COPY src/ src/

COPY --from=frontend-build /app/frontend/build /app/src/main/resources/static

RUN mvn clean package -DskipTests

FROM openjdk:17-jdk-slim

WORKDIR /app

COPY --from=backend-build /app/target/warehouse-0.0.1-SNAPSHOT.jar app.jar

EXPOSE 8080

# Run
ENTRYPOINT ["java", "-jar", "app.jar"]