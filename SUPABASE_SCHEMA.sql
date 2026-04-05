-- ============================================
-- SUPABASE SCHEMA FOR VEJOIN MARKETPLACE
-- ============================================
-- Copy and paste this into your Supabase SQL Editor to create all tables

-- ============================================
-- 1. USERS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'buyer' CHECK (role IN ('buyer', 'seller', 'rider', 'service-provider', 'admin')),
  services JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);

-- ============================================
-- 2. PRODUCTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  price NUMERIC(10, 2) NOT NULL,
  cat VARCHAR(100),
  cond VARCHAR(50),
  img VARCHAR(500),
  seller VARCHAR(255),
  description TEXT,
  quantity INTEGER DEFAULT 1,
  rate NUMERIC(3, 1) DEFAULT 0,
  rev INTEGER DEFAULT 0,
  flash BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_products_seller ON products(seller);
CREATE INDEX idx_products_category ON products(cat);
CREATE INDEX idx_products_created_at ON products(created_at DESC);

-- ============================================
-- 3. ORDERS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  orderCode VARCHAR(50) UNIQUE,
  userId VARCHAR(100),
  userName VARCHAR(255),
  items JSONB NOT NULL,
  total NUMERIC(10, 2) NOT NULL,
  deliveryFee NUMERIC(10, 2) DEFAULT 0,
  address TEXT,
  city VARCHAR(100),
  zip VARCHAR(20),
  phone VARCHAR(20),
  status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'shipped', 'delivered', 'cancelled')),
  rider VARCHAR(255) DEFAULT 'Unassigned',
  date VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_orders_userId ON orders(userId);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created_at ON orders(created_at DESC);

-- ============================================
-- 4. SERVICES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  category VARCHAR(100),
  price NUMERIC(10, 2),
  rate NUMERIC(3, 1) DEFAULT 0,
  rev INTEGER DEFAULT 0,
  badge VARCHAR(100),
  icon VARCHAR(100),
  provider VARCHAR(255),
  providerId VARCHAR(100),
  location VARCHAR(255),
  desc TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_services_providerId ON services(providerId);
CREATE INDEX idx_services_category ON services(category);
CREATE INDEX idx_services_created_at ON services(created_at DESC);

-- ============================================
-- 5. PROVIDER APPLICATIONS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS provider_applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  businessName VARCHAR(255) NOT NULL,
  contactName VARCHAR(255),
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  category VARCHAR(100),
  description TEXT,
  price NUMERIC(10, 2),
  location VARCHAR(255),
  experience VARCHAR(100),
  license VARCHAR(255),
  status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_applications_email ON provider_applications(email);
CREATE INDEX idx_applications_status ON provider_applications(status);
CREATE INDEX idx_applications_created_at ON provider_applications(created_at DESC);

-- ============================================
-- 6. MESSAGES TABLE (Inbox System)
-- ============================================
CREATE TABLE IF NOT EXISTS messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id VARCHAR(100),
  sender_name VARCHAR(255),
  sender_role VARCHAR(50),
  recipient_id VARCHAR(100),
  recipient_role VARCHAR(50),
  subject VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  message_type VARCHAR(50) DEFAULT 'general' CHECK (message_type IN ('general', 'order', 'booking', 'delivery', 'system', 'support')),
  related_id VARCHAR(100), -- ID of related order/booking/etc
  is_read BOOLEAN DEFAULT FALSE,
  priority VARCHAR(20) DEFAULT 'normal' CHECK (priority IN ('low', 'normal', 'high', 'urgent')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_messages_recipient_id ON messages(recipient_id);
CREATE INDEX idx_messages_sender_id ON messages(sender_id);
CREATE INDEX idx_messages_type ON messages(message_type);
CREATE INDEX idx_messages_read ON messages(is_read);
CREATE INDEX idx_messages_created_at ON messages(created_at DESC);

-- ============================================
-- SETUP INSTRUCTIONS
-- ============================================
-- 1. Go to Supabase Dashboard
-- 2. Click on "SQL Editor" in the left sidebar
-- 3. Click "New Query"
-- 4. Copy and paste all the SQL above
-- 5. Click "Run"
-- 6. Update your .env file with:
--    SUPABASE_URL=your_project_url
--    SUPABASE_KEY=your_anon_key
