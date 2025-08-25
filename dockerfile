# Base image
FROM node:20-bullseye-slim

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

RUN npm rebuild lightningcss --build-from-source
# Copy project files
COPY . .

# Build the app
RUN npm run build

# Set environment variables for runtime from Render
ENV NODE_ENV=production

# Expose default Next.js port
EXPOSE 3000

# Start the app
CMD ["npm", "start"]
