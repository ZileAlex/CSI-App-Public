FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install
COPY . .
ARG VITE_USE_TELEGRAM_MOCK=false
ARG VITE_BASE_PATH=/
ENV VITE_USE_TELEGRAM_MOCK=$VITE_USE_TELEGRAM_MOCK
ENV VITE_BASE_PATH=$VITE_BASE_PATH
RUN npm run build

FROM nginx:1.27-alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf.template /etc/nginx/templates/default.conf.template
ENV BACKEND_HOST=backend
ENV BACKEND_PORT=8080
EXPOSE 80
