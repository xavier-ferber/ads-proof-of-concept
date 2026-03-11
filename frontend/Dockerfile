FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npx nx run-many -t build --all --configuration=production

FROM nginx:alpine AS portal
COPY --from=build /app/dist/apps/portal /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80

FROM nginx:alpine AS leave-requests
COPY --from=build /app/dist/apps/leaveRequests /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80

FROM nginx:alpine AS expense-reports
COPY --from=build /app/dist/apps/expenseReports /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80

FROM nginx:alpine AS meeting-rooms
COPY --from=build /app/dist/apps/meetingRooms /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
