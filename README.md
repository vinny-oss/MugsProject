# MugAI - Custom Mug Design & Selling Platform

A full-stack e-commerce platform that allows users to generate AI-powered custom mug designs using DALL-E and purchase them with automated fulfillment through Printful.

## Features

- **AI Image Generation**: Generate unique mug designs using OpenAI's DALL-E 3 API
- **Live Mug Preview**: See generated images immediately displayed on realistic mug mockups
- **Product Customization**: Choose mug sizes (11oz, 15oz), colors, and adjust image positioning
- **E-commerce Flow**: Complete shopping cart and checkout experience
- **Stripe Integration**: Secure payment processing
- **Printful Fulfillment**: Automated order creation and shipping
- **Responsive Design**: Mobile-friendly interface with Tailwind CSS
- **Type-Safe**: Built with TypeScript for reliability

## Tech Stack

- **Frontend**: Next.js 15, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL with Prisma ORM
- **Payment**: Stripe
- **AI**: OpenAI DALL-E 3
- **Fulfillment**: Printful API
- **Deployment**: Vercel-ready

## Prerequisites

Before you begin, ensure you have:

- Node.js 18+ installed
- PostgreSQL database (local or hosted)
- OpenAI API key
- Printful API key and store
- Stripe account (test mode for development)

## Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd MugsProject
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` with your credentials:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/mugai?schema=public"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="generate-with: openssl rand -base64 32"

# OpenAI
OPENAI_API_KEY="sk-your-openai-api-key"

# Printful
PRINTFUL_API_KEY="your-printful-api-key"
PRINTFUL_STORE_ID="your-printful-store-id"

# Stripe
STRIPE_SECRET_KEY="sk_test_your-stripe-secret-key"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_your-stripe-publishable-key"
STRIPE_WEBHOOK_SECRET="whsec_your-webhook-secret"

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 4. Set up the database

```bash
# Generate Prisma Client
npx prisma generate

# Run migrations
npx prisma migrate dev --name init

# (Optional) Seed the database
npx prisma db seed
```

### 5. Run the development server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the application.

## API Configuration

### OpenAI Setup

1. Create an account at [OpenAI](https://platform.openai.com/)
2. Generate an API key from the API keys section
3. Add credits to your account
4. Add the key to your `.env` file

**Rate Limiting**: The app implements rate limiting (10 generations per hour per user) to manage API costs.

### Printful Setup

1. Create a [Printful account](https://www.printful.com/)
2. Create a store
3. Go to Settings → API
4. Generate an API key
5. Add your API key and store ID to `.env`

**Important**:
- Use Printful's sandbox mode for testing
- Sync mug products to your store
- Configure webhook URL: `https://your-domain.com/api/printful/webhook`

### Stripe Setup

1. Create a [Stripe account](https://stripe.com/)
2. Get your test API keys from the Dashboard
3. Add keys to `.env`
4. Set up webhooks:
   - URL: `https://your-domain.com/api/webhooks/stripe`
   - Events to listen for:
     - `checkout.session.completed`
     - `payment_intent.succeeded`
     - `payment_intent.payment_failed`

**Testing**:
- Use test card: `4242 4242 4242 4242`
- Any future expiry date
- Any 3-digit CVC

## Database Schema

The application uses the following main models:

- **User**: User accounts and authentication
- **Design**: AI-generated designs with customization settings
- **Product**: Printful product catalog
- **ProductVariant**: Product variants (sizes, colors)
- **Order**: Customer orders
- **OrderItem**: Individual items in orders
- **CartItem**: Shopping cart items

View the full schema in `prisma/schema.prisma`.

## Project Structure

```
MugsProject/
├── app/
│   ├── api/
│   │   ├── checkout/          # Stripe checkout
│   │   ├── generate-image/    # DALL-E image generation
│   │   ├── printful/          # Printful API routes
│   │   └── webhooks/          # Webhook handlers
│   ├── cart/                  # Shopping cart page
│   ├── checkout/              # Checkout page
│   ├── create/                # Design creation page
│   ├── order/                 # Order pages
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx               # Home page
├── components/
│   ├── ImageGenerator.tsx     # AI image generation UI
│   └── MugPreview.tsx         # 3D mug mockup viewer
├── lib/
│   ├── openai.ts              # OpenAI client
│   ├── printful.ts            # Printful client
│   ├── prisma.ts              # Prisma client
│   └── stripe.ts              # Stripe client
├── prisma/
│   └── schema.prisma          # Database schema
├── .env.example
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## Key Features Explained

### 1. Image Generation Flow

Users never see the raw AI-generated image alone - it's immediately displayed on the mug mockup:

1. User enters prompt
2. Prompt is moderated for safety
3. DALL-E generates image
4. Image is saved to database
5. Image is immediately shown on mug preview

### 2. Mug Mockup System

The `MugPreview` component provides:
- Realistic 3D mug rendering
- Image wrapping on mug surface
- 360° rotation controls
- Different mug colors and sizes
- Real-time customization preview

### 3. Order Fulfillment

1. Customer completes Stripe checkout
2. Shipping address collected via Stripe
3. Order saved to database
4. Webhook triggers Printful order creation
5. Print-ready file sent to Printful
6. Customer receives tracking information

## Testing

### Local Testing

```bash
# Run type checking
npm run build

# Run linter
npm run lint
```

### Test Printful Integration

Use Printful's sandbox mode:

1. Enable sandbox in Printful dashboard
2. Create test orders
3. Verify webhook handling
4. Check order status updates

### Test Stripe Integration

1. Use Stripe test mode
2. Test cards: [Stripe Testing](https://stripe.com/docs/testing)
3. Test webhooks with Stripe CLI:

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

## Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

```bash
# Or use Vercel CLI
npm i -g vercel
vercel
```

### Environment Variables for Production

Update these in your hosting platform:

- Change `NEXTAUTH_URL` to your production URL
- Use production API keys for OpenAI, Printful, and Stripe
- Update `NEXT_PUBLIC_APP_URL`
- Configure production database URL

### Post-Deployment

1. Set up Stripe webhooks with your production URL
2. Set up Printful webhooks with your production URL
3. Test the complete order flow
4. Monitor API usage and costs

## Security Considerations

- API keys are stored in environment variables (never in code)
- Prompt moderation prevents inappropriate content
- Rate limiting on image generation
- Stripe handles all payment data (PCI compliant)
- Input validation on all API routes
- CORS configured for API security

## Cost Management

### OpenAI Costs

- DALL-E 3: ~$0.04 per image (standard quality)
- Implement rate limiting to control costs
- Consider caching popular designs

### Printful Costs

- No upfront costs
- Pay per order (cost varies by product)
- Shipping calculated per order

### Stripe Costs

- 2.9% + $0.30 per transaction
- No monthly fees

## Troubleshooting

### Database Connection Issues

```bash
# Reset database
npx prisma migrate reset

# Regenerate Prisma Client
npx prisma generate
```

### Image Generation Fails

- Check OpenAI API key validity
- Verify account has credits
- Check rate limits
- Review prompt moderation logs

### Printful Integration Issues

- Verify API key is correct
- Check store ID matches
- Ensure products are synced
- Test in sandbox mode first

### Stripe Webhook Issues

- Verify webhook secret is correct
- Check webhook endpoint is accessible
- Use Stripe CLI for local testing
- Review webhook logs in Stripe dashboard

## Future Enhancements

- User authentication with NextAuth.js
- Design gallery and sharing
- Admin dashboard for order management
- Analytics and reporting
- Email notifications
- Design templates
- Bulk ordering
- More product types (t-shirts, posters, etc.)
- Image upload option
- Social media integration

## Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For issues and questions:
- Open an issue on GitHub
- Check the documentation
- Review API documentation for integrations

## Acknowledgments

- Next.js team for the amazing framework
- OpenAI for DALL-E API
- Printful for fulfillment services
- Stripe for payment processing
- Tailwind CSS for styling utilities

---

Built with ❤️ using Next.js, TypeScript, and AI
