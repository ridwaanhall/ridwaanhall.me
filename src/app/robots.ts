import { baseURL } from '@/app/resources'
import { headers } from 'next/headers'

export default function robots() {
    const headersList = headers()
    const host = headersList.get('host') || ''
    
    // Block all crawlers for v2.ridwaanhall.com
    if (host.includes('v2.ridwaanhall.com')) {
        return {
            rules: [
                {
                    userAgent: '*',
                    disallow: '/',
                },
            ],
            sitemap: `https://${baseURL}/sitemap.xml`,
        }
    }
    
    // Allow crawlers for main domain
    return {
        rules: [
            {
                userAgent: '*',
            },
        ],
        sitemap: `https://${baseURL}/sitemap.xml`,
    }
}