import { authOptions } from '@/lib/auth';
import NextAuth from 'next-auth';

const handler = NextAuth(authOptions);

// NextAuth responde 500 a un GET en el callback de credenciales (el login usa POST).
// Lo piden bots y vistas previas de links: 405 para que no cuente como error del servidor.
const GET = (req: Request, ctx: unknown): Promise<Response> | Response => {
  if (/\/callback\/credentials\/?$/.test(new URL(req.url).pathname)) {
    return new Response(null, { status: 405, headers: { Allow: 'POST' } });
  }
  return handler(req, ctx);
};

export { GET, handler as POST };
