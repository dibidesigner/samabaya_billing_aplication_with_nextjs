# --- STAGE 1: Build the React Application (using Node.js 22) ---
FROM node:22-alpine AS builder

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application source code
COPY . .

# Build the React-Vite app for production. This generates the 'dist' folder.
RUN npm run build

# --- STAGE 2: Serve the Static Files with Nginx ---
# Use a lightweight Nginx image to serve the static files
FROM nginx:stable-alpine

# Copy the built files from the 'builder' stage to Nginx's default web directory
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose the default HTTP port
EXPOSE 80

# Command to start the Nginx server
CMD ["nginx", "-g", "daemon off;"]