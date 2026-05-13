import http from 'node:http'

const users = []

const server = http.createServer((req, res) => {
  const { method, url } = req

  if (method == 'GET' && url === '/users') {
    return res
      .setHeaders('Content-Type', 'application/json')  
      .end(JSON.stringify(users))
  }

  if (method === 'POST' && url === '/create-users') {
    users.push({
      id: 1,
      name: 'Maycon Daniel',
      email: 'maycon.daniel@example.com'
    })
    
    return res.writeHead(201).end()
  }

  return res.writeHead(404).end()
})

server.listen(3333)