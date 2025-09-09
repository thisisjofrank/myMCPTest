```javascript
import { serve } from 'https://deno.land/std@0.79.0/http/server.ts';

const server = serve({ port: 8000 });
console.log('Server running on http://localhost:8000/');

for await (const request of server) {
  request.respond({ body: 'A computer built this!' });
}
```

To run the command, please use `deno run --allow-net server.js`