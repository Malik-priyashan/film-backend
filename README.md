# film-be

Next.js backend project with Supabase connection support.

## Supabase setup

1. Copy [.env.example](.env.example) to `.env.local`.
2. Fill these values from your Supabase project settings:
	- `NEXT_PUBLIC_SUPABASE_URL`
	- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
	- `SUPABASE_SERVICE_ROLE_KEY`
3. (Optional) Set `SUPABASE_HEALTHCHECK_TABLE` to run a DB table probe.

## Run the project

```bash
npm run dev
```

## Verify Supabase connection

Open:

- `http://localhost:3000/api/supabase`

If configured correctly, it returns a JSON success response.

## Supabase server client

Server client is located at:

- [src/lib/supabase/server.ts](src/lib/supabase/server.ts)

Health endpoint is located at:

- [src/app/api/supabase/route.ts](src/app/api/supabase/route.ts)
