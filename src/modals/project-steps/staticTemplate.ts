import { Template } from "./SelectTemplateStep";

export const STATIC_TEMPLATES: Template[] = [
    {
        id: 'landing-page1',
        name: 'Modern Landing Page',
        html: '<div style="padding: 20px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border-radius: 8px;"><h2>Modern Design</h2><p>Clean and professional layout</p></div>',
        tags: ['Business', 'Modern', 'Professional'],
        subdomain: 'modern-landing-page',
        visibility: 'public',
        seoTitle: 'Modern Landing Page',
        seoDescription: 'A modern landing page template',
        seoKeywords: 'modern, landing, page, template',
        favicon: 'https://via.placeholder.com/150',
    },
    {
        id: 'landing-page2',
        name: 'SaaS Platform',
        html: '<div style="padding: 20px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border-radius: 8px;"><h2>SaaS Platform</h2><p>Perfect for software as a service businesses</p></div>',
        tags: ['SaaS', 'Business', 'Modern'],
        subdomain: 'saas-platform',
        visibility: 'public',
        seoTitle: 'SaaS Platform Template',
        seoDescription: 'Professional template for SaaS businesses',
        seoKeywords: 'saas, platform, software, business, template',
        favicon: 'https://via.placeholder.com/150',
    },

];