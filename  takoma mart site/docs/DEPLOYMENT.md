# Deployment Guide

## Production Deployment

### Backend Deployment (Heroku)

1. Install Heroku CLI: https://devcenter.heroku.com/articles/heroku-cli
2. Create Heroku app:
   ```bash
   heroku login
   cd backend
   heroku create takoma-mart-api
   ```

3. Add MongoDB Atlas:
   ```bash
   heroku addons:create mongolab:sandbox
   ```

4. Set environment variables:
   ```bash
   heroku config:set JWT_SECRET=your_secret
   heroku config:set STRIPE_SECRET_KEY=sk_live_...
   ```

5. Deploy:
   ```bash
   git push heroku main
   ```

### Frontend Deployment (Vercel)

1. Create account at https://vercel.com
2. Connect GitHub repository
3. Set build command: `npm run build`
4. Set output directory: `build`
5. Deploy!

### Using AWS

#### EC2 Instance
```bash
# SSH into instance
ssh -i key.pem ubuntu@your-instance.com

# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Clone repository
git clone <your-repo>
cd takoma-mart/backend

# Install and run
npm install
npm start
```

#### RDS Database
- Create RDS instance for MongoDB
- Update MONGODB_URI to RDS endpoint

#### S3 for File Storage
```bash
npm install aws-sdk
# Configure AWS credentials
```

### Using DigitalOcean

```bash
# Create Droplet, SSH in
ssh root@your-droplet-ip

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Clone and deploy
git clone <your-repo>
cd takoma-mart
docker-compose up -d
```

### Environment Variables (Production)

```
NODE_ENV=production
MONGODB_URI=<production-mongodb-url>
JWT_SECRET=<strong-random-secret>
STRIPE_PUBLIC_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...
PAYPAL_CLIENT_ID=<production-id>
PAYPAL_SECRET=<production-secret>
SMTP_HOST=<your-smtp-host>
SMTP_USER=<your-email>
SMTP_PASS=<your-password>
FRONTEND_URL=https://yourdomain.com
ADMIN_URL=https://admin.yourdomain.com
STAFF_URL=https://staff.yourdomain.com
```

### SSL Certificate

Use Let's Encrypt (free):
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot certonly --standalone -d yourdomain.com
```

### Performance Optimization

1. **Enable Caching**
   - Redis for session storage
   - CDN for static files

2. **Database Indexing**
   - Index frequently queried fields
   - Monitor slow queries

3. **API Rate Limiting**
   - Implemented in backend
   - Configure based on load

4. **Image Optimization**
   - Use Cloudinary for images
   - Implement lazy loading

## Monitoring & Maintenance

### Logs
```bash
# View logs
heroku logs --tail

# Or check application logs
tail -f /var/log/app.log
```

### Backups
```bash
# MongoDB backup
mongodump --db takoma-mart --out ./backups

# Restore
mongorestore ./backups/takoma-mart
```

### Updates
```bash
# Update dependencies
npm outdated
npm update

# Test before deploying
npm test
npm run build
```

## Security Checklist

- [ ] All environment variables set
- [ ] SSL/TLS certificate installed
- [ ] CORS properly configured
- [ ] Database backups enabled
- [ ] Rate limiting active
- [ ] Input validation enabled
- [ ] Error handling in place
- [ ] Monitoring alerts set up
- [ ] Regular security updates
- [ ] Penetration testing done

---

For more help, see INSTALLATION.md or contact support@takomamart.com
