const fs = require("fs");
const path = require("path");

const infraFiles = {
  "Dockerfile.server": `FROM node:18-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm install\nCOPY . .\nEXPOSE 5000\nCMD ["node", "app.js"]`,
  "Dockerfile.client": `FROM node:18-alpine as build\nWORKDIR /app\nCOPY package*.json ./\nRUN npm install\nCOPY . .\nRUN npm run build\n\nFROM nginx:alpine\nCOPY --from=build /app/dist /usr/share/nginx/html\nEXPOSE 80\nCMD ["nginx", "-g", "daemon off;"]`,
  "docker-compose.yml": `version: '3.8'\nservices:\n  server:\n    build:\n      context: ../server\n      dockerfile: ../infra/Dockerfile.server\n    ports:\n      - "5000:5000"\n    environment:\n      - MONGO_URI=mongodb://mongo:27017/agriconnect\n\n  client:\n    build:\n      context: ../client\n      dockerfile: ../infra/Dockerfile.client\n    ports:\n      - "80:80"\n\n  mongo:\n    image: mongo:latest\n    ports:\n      - "27017:27017"\n    volumes:\n      - mongo_data:/data/db\n\nvolumes:\n  mongo_data:\n`,
  "k8s/deployment.yaml": `apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: agriconnect-server\nspec:\n  replicas: 3\n  selector:\n    matchLabels:\n      app: agriconnect-server\n  template:\n    metadata:\n      labels:\n        app: agriconnect-server\n    spec:\n      containers:\n      - name: agriconnect-server\n        image: agriconnect/server:v1\n        ports:\n        - containerPort: 5000\n--- \napiVersion: v1\nkind: Service\nmetadata:\n  name: agriconnect-server-svc\nspec:\n  selector:\n    app: agriconnect-server\n  ports:\n    - protocol: TCP\n      port: 80\n      targetPort: 5000\n  type: LoadBalancer`,
};

for (const [name, content] of Object.entries(infraFiles)) {
  const filePath = path.join(__dirname, "infra", name);
  const dirPath = path.dirname(filePath);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
  fs.writeFileSync(filePath, content);
}

console.log("Infra folders properly populated!");
