# Deployment & Scaling Plan

## Hosting Frontend + Backend  
- Use Vercel (free tier) which supports Next.js serverless functions.  
- Use separate database hosting: Supabase/PostgreSQL with free or low cost plan.  
- For 10-50k users/month: aim for static generation for product pages, cache API responses, use CDN.  
- Use environment variables securely.

## Cost Optimization  
- Use free tiers until traffic grows.  
- Use serverless functions which scale automatically.  
- Use static pages for category & product listing (revalidate every few minutes).  
- Cache heavy queries.

## Monitoring & Scaling  
- Monitor DB performance, query times.  
- Enable caching or Redis if needed.  
- When traffic >50k/month, consider dedicated DB or paid plan.

## Backup & Security  
- Use HTTPS (Vercel provides).  
- Ensure payment gateway callback endpoint secured.  
- Keep secrets hidden, use env vars.  
