const fs = require('fs')

if (!fs.existsSync('.env')) {
  fs.copyFileSync('.env.sample', '.env')
}

fs.mkdirSync('tmp/pgdata', { recursive: true })
