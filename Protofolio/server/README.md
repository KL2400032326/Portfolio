# Election simulator server

This small server simulates vote updates and emits them over socket.io on port 4000 by default.

Run locally:

```powershell
cd server
npm install
npm start
```

Endpoints:
- `GET /snapshot` — returns current totals and precinct list
- socket.io events:
  - `snapshot` — full snapshot when a client connects
  - `vote_update` — emitted regularly with precinct deltas and totals

