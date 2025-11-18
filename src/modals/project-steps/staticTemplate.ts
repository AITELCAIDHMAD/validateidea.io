import { Template } from "./SelectTemplateStep";

export const STATIC_TEMPLATES: Template[] = [
    {
        id: 'landing-page1',
        name: 'Modern Landing Page',
        html: '<div style="padding: 20px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border-radius: 8px;"><h2>Modern Design</h2><p>Clean and professional layout</p></div>',
        tags: ['Business', 'Modern', 'Professional'],
        projectName: 'Modern Landing Page',
        subdomain: 'modern-landing-page',
        description: 'A modern landing page template',
        visibility: 'public',
        seoTitle: 'Modern Landing Page',
        seoDescription: 'A modern landing page template',
        seoKeywords: 'modern, landing, page, template',
        logo: 'https://via.placeholder.com/150',
        favicon: 'https://via.placeholder.com/150',
    },
    {
        id: 'landing-page2',
        name: 'SaaS Platform',
        html: '<div style="padding: 20px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border-radius: 8px;"><h2>SaaS Platform</h2><p>Perfect for software as a service businesses</p></div>',
        tags: ['SaaS', 'Business', 'Modern'],
        projectName: 'SaaS Platform',
        subdomain: 'saas-platform',
        description: 'A professional SaaS platform template',
        visibility: 'public',
        seoTitle: 'SaaS Platform Template',
        seoDescription: 'Professional template for SaaS businesses',
        seoKeywords: 'saas, platform, software, business, template',
        logo: 'https://via.placeholder.com/150',
        favicon: 'https://via.placeholder.com/150',
    },

];