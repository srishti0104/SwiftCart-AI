# enable-replset.ps1
# Run this ONCE as Administrator in PowerShell.
# Right-click PowerShell -> "Run as Administrator", then:
#   cd "C:\Users\Srishti\OneDrive\Desktop\SwiftCart\SwiftCart-AI"
#   .\enable-replset.ps1

Write-Host "Stopping MongoDB service..." -ForegroundColor Yellow
Stop-Service -Name "MongoDB" -Force
Start-Sleep -Seconds 3

$cfgPath = "C:\Program Files\MongoDB\Server\8.3\bin\mongod.cfg"
Write-Host "Writing replica set config to $cfgPath..." -ForegroundColor Yellow

@"
# mongod.conf — updated by enable-replset.ps1
storage:
  dbPath: C:\Program Files\MongoDB\Server\8.3\data

systemLog:
  destination: file
  logAppend: true
  path: C:\Program Files\MongoDB\Server\8.3\log\mongod.log

net:
  port: 27017
  bindIp: 127.0.0.1

replication:
  replSetName: "rs0"
"@ | Set-Content $cfgPath -Encoding UTF8

Write-Host "Starting MongoDB service..." -ForegroundColor Yellow
Start-Service -Name "MongoDB"
Start-Sleep -Seconds 5

Write-Host "Initialising replica set rs0..." -ForegroundColor Yellow
$nodeExe = (Get-Command node).Source
& $nodeExe -e @"
const { MongoClient } = require('mongodb');
async function init() {
  const client = new MongoClient('mongodb://127.0.0.1:27017');
  await client.connect();
  try {
    const status = await client.db('admin').command({ replSetGetStatus: 1 });
    console.log('Already initialised, state:', status.myState);
  } catch(e) {
    if (e.code === 94 || e.codeName === 'NotYetInitialized') {
      const r = await client.db('admin').command({
        replSetInitiate: { _id: 'rs0', members: [{ _id: 0, host: '127.0.0.1:27017' }] }
      });
      console.log('rs.initiate() result:', JSON.stringify(r));
    } else { throw e; }
  }
  await client.close();
}
init().catch(e => { console.error(e.message); process.exit(1); });
"@ 2>&1

Write-Host ""
Write-Host "Done! MongoDB is now running as a replica set (rs0)." -ForegroundColor Green
Write-Host "You can now run: npm run seed && npm start" -ForegroundColor Green
