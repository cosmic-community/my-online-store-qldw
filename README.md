# My Online Store

![App Preview](https://imgix.cosmicjs.com/6ef27b10-4012-11f1-8d30-073df91da89f-autopilot-photo-1514228742587-6b1558fcca3d-1777058334010.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern, beautifully designed e-commerce storefront built with Next.js 16 and powered by [Cosmic](https://www.cosmicjs.com). Browse products, explore categories, and read authentic customer reviews.

## Features

- 🛍️ Product catalog with detailed product pages
- 🏷️ Category browsing with dedicated category pages
- ⭐ Customer reviews with star ratings
- 📦 Real-time inventory status
- 🖼️ Image galleries with imgix optimization
- 📱 Fully responsive design
- ⚡ Server-side rendering for optimal performance
- 🎨 Modern UI with Tailwind CSS

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69ebc1d75437d81e2f178745&clone_repository=69ebc2b75437d81e2f178781)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for an online store with products (including images, pricing, description, and inventory status), product categories, and customer reviews.
> 
> User instructions: The shop"

### Code Generation Prompt

> Build a Next.js application for an online business called "My Online Store". The content is managed in Cosmic CMS with the following object types: categories, products, reviews. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
> 
> User instructions: The shop

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Cosmic SDK** - Headless CMS integration
- **imgix** - Image optimization

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- A Cosmic account with your bucket configured

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   bun install
   ```
3. Set up environment variables in `.env.local`:
   ```
   COSMIC_BUCKET_SLUG=your-bucket-slug
   COSMIC_READ_KEY=your-read-key
   COSMIC_WRITE_KEY=your-write-key
   ```
4. Run the development server:
   ```bash
   bun run dev
   ```

## Cosmic SDK Examples

```typescript
// Fetch all products with category relationships
const response = await cosmic.objects
  .find({ type: 'products' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1);

// Fetch a single product by slug
const response = await cosmic.objects
  .findOne({ type: 'products', slug: 'product-slug' })
  .depth(1);

// Fetch reviews for a specific product
const response = await cosmic.objects
  .find({ type: 'reviews', 'metadata.product': productId })
  .depth(1);
```

## Cosmic CMS Integration

This application connects to three content types:
- **Products** - Items for sale with pricing, images, and inventory
- **Categories** - Product groupings with descriptions
- **Reviews** - Customer feedback with ratings

Read more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

Deploy to Vercel, Netlify, or any platform supporting Next.js. Set your environment variables in your hosting platform's dashboard.

<!-- README_END -->