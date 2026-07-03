import { NextResponse } from 'next/server'

/*
  Plugin Integration:
  Your Minecraft plugin periodically (e.g. every 30s) sends server data
  via HTTP POST to this endpoint.

  The frontend calls GET /api/server to fetch current data.
*/

let serverData = {
  online: false,
  players: {
    online: 0,
    max: 100,
    list: []
  },
  staff: {
    online: [],
    offline: []
  },
  version: '1.20.4',
  motd: 'NYX SMP - Welcome!',
  uptime: '0d 0h 0m',
  tps: 20.0,
  world: {
    name: 'world',
    players: 0
  },
  lastUpdate: null
}

// POST: Plugin sends current data
export async function POST(request) {
  try {
    const data = await request.json()

    serverData = {
      ...serverData,
      ...data,
      lastUpdate: new Date().toISOString()
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Invalid data' }, { status: 400 })
  }
}

// GET: Frontend fetches current data
export async function GET() {
  // If data is older than 2 minutes -> mark server as offline
  if (serverData.lastUpdate) {
    const age = Date.now() - new Date(serverData.lastUpdate).getTime()
    if (age > 120000) {
      serverData.online = false
      serverData.players.online = 0
      serverData.players.list = []
      serverData.staff.online = []
    }
  }

  return NextResponse.json(serverData)
}
