## Stage 1: Build the Angular app using Node 20 to support modern JS syntax
FROM node:20 AS build
WORKDIR /app

# Copy package files and install dependencies (including devDependencies needed for build)
COPY package*.json ./
# prefer npm ci for reproducible installs; fall back to npm install if no lockfile
RUN if [ -f package-lock.json ]; then npm ci --silent; else npm install --silent; fi

# Copy source and build using the local CLI via npx (avoids installing an older global @angular/cli)
COPY . .
RUN npx ng build --configuration=production

## Stage 2: Serve the built files with nginx
FROM nginx:alpine
COPY --from=build /app/dist/angular9-springboot-client /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]


