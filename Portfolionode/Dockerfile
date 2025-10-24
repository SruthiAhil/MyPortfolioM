FROM node:20-alpine

# Create app directory
WORKDIR /app

# Copy package files first (so Docker caches this step)
COPY package*.json ./

# Install dependencies
RUN npm install
RUN npm install --save-dev tsx

# Copy the rest of your app
COPY . .

# Start the app
CMD ["npm", "run", "dev"]

