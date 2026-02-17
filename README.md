# Smart Bookmark Manager

A bookmark management application built with Next.js 14, Tailwind CSS, and Supabase.

## Development Notes

A few things that tripped me up while building this:

**Google OAuth redirect URI** - Spent way too long debugging why Google login wasn't working. Turns out the redirect URI in Google Console needs to be your Supabase callback URL (`https://your-project-ref.supabase.co/auth/v1/callback`), NOT your Next.js app URL. The error messages weren't super helpful here.

**Supabase RLS policies** - Initially forgot to enable Row Level Security on the bookmarks table. Couldn't figure out why I could create bookmarks but couldn't see them. Make sure you run ALL the SQL including the RLS policies, not just the table creation.

**Auth callback route** - Had to create a specific callback route at `/auth/callback` to handle the OAuth redirect. Without it, users just get stuck on the Supabase URL after signing in. The route needs to exchange the code for a session and redirect properly.

**Server vs Client Supabase** - Learned the hard way that you need different Supabase clients for server components vs client components in Next.js 14. Using the wrong one causes auth to break silently.



