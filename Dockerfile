# Stage 1: Build Angular app
FROM node:18 AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build --prod

# Stage 2: Serve with Nginx
FROM nginx:alpine
# Remove default nginx index page
RUN rm -rf /usr/share/nginx/html/*

# Copy Angular build files to nginx html folder
COPY --from=build /app/dist/collge-management/browser /usr/share/nginx/html

# Copy nginx config (optional if you need SPA routing)
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
