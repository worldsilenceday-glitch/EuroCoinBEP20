# EuroCoin Frontend - Netlify Deployment Guide

This guide will help you deploy your EuroCoin frontend dashboard to Netlify with a public URL.

## 🚀 Quick Deployment Steps

### Option 1: Drag & Drop (Simplest)

1. **Build your frontend:**
   ```bash
   cd frontend
   npm install
   npm run build
   ```

2. **Deploy to Netlify:**
   - Go to [https://app.netlify.com](https://app.netlify.com)
   - Click "Add new site" → "Deploy manually"
   - Drag the `.next` folder to the deployment area
   - Your site will be live instantly!

### Option 2: GitHub Integration (Recommended)

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Deploy EuroCoin frontend"
   git push origin main
   ```

2. **Connect Netlify to GitHub:**
   - Go to [Netlify](https://app.netlify.com)
   - Click "Add new site" → "Import from Git"
   - Connect your GitHub account
   - Select your EuroCoin repository
   - Set build settings:
     - **Build command:** `npm run build`
     - **Publish directory:** `.next`
   - Click "Deploy site"

## ⚙️ Environment Variables Setup

After deployment, set these environment variables in **Netlify Dashboard → Site Settings → Environment Variables**:

| Variable | Description | Example Value |
|----------|-------------|---------------|
| `NEXT_PUBLIC_BACKEND_URL` | Your backend API URL | `https://your-backend-api.com` |
| `NEXT_PUBLIC_BSC_RPC_URL` | BSC RPC endpoint | `https://bsc-dataseed.binance.org/` |
| `NEXT_PUBLIC_TOKEN_ADDRESS` | Deployed EuroCoin contract | `0x742d35Cc6634C0532925a3b8D4C9e7a7D6a1C3F6` |
| `NEXT_PUBLIC_NETWORK_NAME` | Network display name | `BSC Mainnet` |
| `NEXT_PUBLIC_CHAIN_ID` | Blockchain network ID | `56` |

## 🔧 Configuration Files

### netlify.toml
```toml
[build]
  command = "npm run build"
  publish = ".next"

[build.environment]
  NODE_VERSION = "18"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### next.config.js
Optimized for Netlify with:
- Static export compatibility
- Environment variable handling
- Image optimization settings
- Production optimizations

## 📋 Pre-Deployment Checklist

- [ ] **Smart Contract Deployed**: EuroCoin contract deployed to BSC
- [ ] **Backend API Running**: Backend is deployed and accessible
- [ ] **Environment Variables**: All required variables are set in Netlify
- [ ] **Build Success**: `npm run build` completes without errors
- [ ] **Wallet Connection**: MetaMask integration works correctly
- [ ] **API Endpoints**: All backend API calls are functional

## 🧪 Testing After Deployment

1. **Access your Netlify URL**
2. **Connect Wallet**: Use MetaMask to connect
3. **Check Balance**: Verify balance displays correctly
4. **Test Transfer**: Send a small amount of EURC
5. **Verify History**: Check transaction history loads
6. **Mobile Test**: Ensure responsive design works

## 🌐 Custom Domain Setup

1. **In Netlify Dashboard:**
   - Go to "Domain settings"
   - Click "Add custom domain"
   - Enter your domain (e.g., `eurocoin.io`)

2. **DNS Configuration:**
   - Add CNAME record pointing to your Netlify URL
   - Or use Netlify DNS for easier management

## 🔒 Security Considerations

- **HTTPS**: Netlify provides free SSL certificates
- **CORS**: Ensure backend allows your Netlify domain
- **API Keys**: Never expose private keys in frontend
- **Rate Limiting**: Implement proper rate limiting on backend

## 🛠️ Troubleshooting

### Common Issues:

1. **Build Failures:**
   - Check Node.js version compatibility
   - Verify all dependencies are installed
   - Review build logs in Netlify dashboard

2. **Environment Variables Not Working:**
   - Ensure variables are prefixed with `NEXT_PUBLIC_`
   - Redeploy after changing environment variables
   - Check variable names for typos

3. **Wallet Connection Issues:**
   - Verify MetaMask is installed
   - Check if on correct network (BSC Mainnet/Testnet)
   - Ensure contract address is correct

4. **API Connection Problems:**
   - Verify backend URL is correct
   - Check CORS settings on backend
   - Ensure backend is running and accessible

### Debug Commands:
```bash
# Test build locally
cd frontend
npm run build

# Test production build
npm start

# Check environment variables
echo $NEXT_PUBLIC_BACKEND_URL
```

## 📈 Performance Optimization

- **Enable Netlify CDN**: Automatic global distribution
- **Use Image Optimization**: Next.js built-in optimization
- **Enable Compression**: Netlify handles gzip/brotli
- **Cache Headers**: Configure for static assets

## 🔄 Continuous Deployment

Set up automatic deployments:
1. Connect GitHub repository
2. Enable "Auto publishing" in Netlify
3. Every push to main branch triggers new deployment
4. Use branch deploys for testing features

## 📞 Support

- **Netlify Docs**: [https://docs.netlify.com](https://docs.netlify.com)
- **Next.js Deployment**: [https://nextjs.org/docs/deployment](https://nextjs.org/docs/deployment)
- **BSC Integration**: [https://docs.binance.org](https://docs.binance.org)

---

**Your EuroCoin dashboard will be live at: `https://your-site-name.netlify.app`**

*Deploy with confidence! 🚀*
