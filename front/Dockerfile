FROM node:18

WORKDIR /front

COPY package*.json ./

COPY . .

RUN npm install

CMD ["npm","start"]

