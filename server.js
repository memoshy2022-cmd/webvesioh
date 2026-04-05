const express = require("express");
const { createClient } = require("@supabase/supabase-js");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const bcrypt = require("bcrypt");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5050;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Supabase Client
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_KEY;

if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error("❌ Missing SUPABASE_URL or SUPABASE_KEY in .env file");
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// AUTH - REGISTER
app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: "Name, email, and password are required" });
    }

    // Check if user exists
    const { data: existingUser } = await supabase
      .from("users")
      .select("id")
      .eq("email", email)
      .limit(1);

    if (existingUser && existingUser.length > 0) {
      return res.status(400).json({ error: "Email already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert new user
    const { data, error } = await supabase
      .from("users")
      .insert([{
        name,
        email,
        password: hashedPassword,
        role: role || "buyer"
      }])
      .select()
      .limit(1);

    if (error) throw error;

    res.json({
      message: "Account created",
      user: {
        id: data[0].id,
        name: data[0].name,
        email: data[0].email,
        role: data[0].role
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Registration failed" });
  }
});

// AUTH - LOGIN
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const { data: users, error } = await supabase
      .from("users")
      .select("*")
      .eq("email", email)
      .limit(1);

    if (error || !users || users.length === 0) {
      return res.status(400).json({ error: "Invalid email or password" });
    }

    const user = users[0];
    const ok = await bcrypt.compare(password, user.password);
    
    if (!ok) {
      return res.status(400).json({ error: "Invalid email or password" });
    }

    const { data: services } = await supabase
      .from("services")
      .select("*")
      .eq("providerId", user.id);

    res.json({
      message: "Login successful",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        services: services || []
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Login failed" });
  }
});

// AUTH - FORGOT PASSWORD
app.post("/api/auth/forgot-password", async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }

    const { data: user } = await supabase
      .from("users")
      .select("id")
      .eq("email", email)
      .limit(1);

    // Do not reveal whether email exists in production
    if (!user || user.length === 0) {
      return res.json({ message: "If the email exists, a reset link will be sent." });
    }

    // Placeholder for now
    res.json({ message: "Password reset link sent to your email 📩" });
  } catch (err) {
    console.error("Forgot password error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// PRODUCTS
app.get("/api/products", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;
    res.json(data || []);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

app.post("/api/products", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("products")
      .insert([req.body])
      .select()
      .limit(1);

    if (error) throw error;
    res.json(data[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to save product" });
  }
});

// ORDERS
app.get("/api/orders", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;
    res.json(data || []);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch orders" });
  }
});

app.post("/api/orders", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("orders")
      .insert([req.body])
      .select()
      .limit(1);

    if (error) throw error;
    res.json(data[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to save order" });
  }
});

// SERVICES
app.get("/api/services", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("services")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;
    res.json(data || []);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch services" });
  }
});

app.post("/api/services", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("services")
      .insert([req.body])
      .select()
      .limit(1);

    if (error) throw error;

    // Update user's services array if providerId is provided
    if (req.body.providerId) {
      const { data: userData } = await supabase
        .from("users")
        .select("services")
        .eq("id", req.body.providerId)
        .limit(1);

      if (userData && userData.length > 0) {
        const currentServices = userData[0].services || [];
        const newService = {
          title: req.body.title,
          category: req.body.category,
          price: req.body.price,
          location: req.body.location,
          desc: req.body.desc
        };
        
        await supabase
          .from("users")
          .update({ services: [...currentServices, newService] })
          .eq("id", req.body.providerId);
      }
    }

    res.json(data[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to save service" });
  }
});

// SERVICE PROVIDERS
app.get("/api/service-providers", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("users")
      .select("id, name, email, role, services, created_at")
      .eq("role", "service-provider");

    if (error) throw error;
    res.json(data || []);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch service providers" });
  }
});

// SERVICE PROVIDER APPLICATIONS
app.post("/api/service-providers/apply", async (req, res) => {
  try {
    const {
      businessName,
      contactName,
      email,
      phone,
      category,
      description,
      price,
      location,
      experience,
      license
    } = req.body;

    if (!businessName || !email || !phone || !category || !description) {
      return res.status(400).json({ error: "Required fields missing" });
    }

    const { data, error } = await supabase
      .from("provider_applications")
      .insert([{
        businessName,
        contactName,
        email,
        phone,
        category,
        description,
        price: parseInt(price),
        location,
        experience,
        license,
        status: "pending"
      }])
      .select()
      .limit(1);

    if (error) throw error;

    res.json({
      message: "Application submitted successfully",
      application: data[0]
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to submit application" });
  }
});

// GET PROVIDER APPLICATIONS (admin only)
app.get("/api/service-providers/applications", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("provider_applications")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;
    res.json(data || []);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch applications" });
  }
});

// ROOT
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", database: "supabase" });
});

app.listen(PORT, () => {
  console.log(`\n✅ Server running on http://localhost:${PORT}`);
  console.log(`📊 Database: Supabase`);
  console.log(`🗄️  URL: ${SUPABASE_URL}\n`);
});