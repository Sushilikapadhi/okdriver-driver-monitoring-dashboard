# Driver Monitoring Dashboard

This project is a real-time driver monitoring dashboard that simulates fleet safety monitoring.

## Features
- Real-time driver event streaming using WebSocket (Socket.IO)
- REST API to ingest driver events
- Live dashboard with charts and event table
- Speeding violation alerts
- Dashcam video simulation

## Tech Stack
- Backend: Node.js, Express
- Frontend: React
- Real-time communication: Socket.IO

## API Endpoint
POST /events

Example request:
{
  "driver_id": 2,
  "speed": 105,
  "event_type": "speeding"
}

## WebSocket Event
Event Name: new_event

Description: Broadcasts driver events to connected dashboard clients.

## How to Run
1. Install dependencies
npm install

2. Start backend
node server.js

3. Start event generator
node generator.js

4. Start frontend
npm start
