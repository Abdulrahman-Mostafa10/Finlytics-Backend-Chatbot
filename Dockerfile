FROM node:22.18.0-slim

# Create a non-root user
RUN useradd --create-home --shell /bin/bash finlytics-backend

WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy source code
COPY . .

# Build TypeScript (ensure package.json has "build": "tsc")
RUN npm run build

# Adjust permissions
RUN chown -R finlytics-backend:finlytics-backend /app

# Switch to non-root user
USER finlytics-backend

ENV NODE_ENV=development
ENV PORT=3000

EXPOSE 3000

# Run the app
CMD ["node", "dist/app.js"]
