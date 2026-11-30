import { once } from 'node:events'
import { type IncomingMessage, type Server, type ServerResponse, createServer } from 'node:http'
import type { AddressInfo } from 'node:net'

import { handle as handleAdd } from './api/add.ts'

const CONTENT_TYPE_TEXT_PLAIN = 'text/plain; charset=utf-8'
const CONTENT_TYPE_JSON = 'application/json; charset=utf-8'

export class App {
  #server: Server

  public constructor() {
    this.#server = createServer()
  }

  async #handleRequest(request: IncomingMessage, response: ServerResponse): Promise<void> {
    const path = new URL(request.url ?? '/', 'http://127.0.0.1').pathname

    switch (path) {
      case '/': {
        response.writeHead(200, { 'Content-Type': CONTENT_TYPE_TEXT_PLAIN })
        response.end('Hello from typescript-project-template')
        break
      }
      case '/api/add': {
        let body: string = ''
        for await (const chunk of request) {
          body += chunk
        }

        let respBody: string
        try {
          respBody = await handleAdd(body)
        } catch (error) {
          respBody = JSON.stringify({ error: String(error) })
        }

        response.writeHead(200, { 'Content-Type': CONTENT_TYPE_JSON })
        response.end(respBody)
        break
      }
      default: {
        response.writeHead(404, { 'Content-Type': CONTENT_TYPE_TEXT_PLAIN })
        response.end('Not Found')
      }
    }
  }

  public init(): Promise<void> {
    this.#server.on('request', (request, response) => void this.#handleRequest(request, response))
    return Promise.resolve()
  }

  public async start(port: number = 3000, host: string = '127.0.0.1'): Promise<AddressInfo> {
    const listening = once(this.#server, 'listening')
    this.#server.listen(port, host)
    await listening

    const address = this.#server.address()
    if (address === null || typeof address === 'string') {
      throw new Error('Expected the server to listen on a TCP address')
    }

    return address
  }

  public async stop(): Promise<void> {
    const closed = once(this.#server, 'close')
    this.#server.close()
    await closed
  }
}

if (import.meta.main) {
  const app = new App()
  await app.init()
  const port = Number(process.env.PORT ?? 3000)
  const serverAddress = await app.start(port)
  // For illustration we just use console logging. For production code, use proper logging library.
  // eslint-disable-next-line no-console
  console.info(`Server running at http://${serverAddress.address}:${serverAddress.port}/\n`)
}
