
# Use the official Node.js image as the base image
FROM node:20-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json to the working directory
COPY package.json yarn.lock ./

RUN yarn install --ignore-scripts

COPY . .

RUN yarn build

ENV NODE_ENV=production

EXPOSE 3333
ENV PORT=3333

CMD ["node", "dist//src/main"]