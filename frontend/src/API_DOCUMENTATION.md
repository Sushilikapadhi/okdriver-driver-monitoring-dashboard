# API Documentation

## POST /event

### Description
Receives driver event data and broadcasts it to the dashboard using WebSocket.

### Request Body

{
  "driver_id": number,
  "speed": number,
  "event_type": "normal" | "speeding"
}

### Example Request

{
  "driver_id": 2,
  "speed": 105,
  "event_type": "speeding"
}

### Response

Event stored successfully.

### WebSocket Event

Event name: new_event

Description:
Broadcasts the driver event to all connected dashboard clients.