
-- Orders table (base material + mix orders)
CREATE TABLE public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT,
  delivery_address TEXT NOT NULL,
  product_type TEXT NOT NULL,
  product_name TEXT NOT NULL,
  product_id UUID,
  quantity INTEGER NOT NULL DEFAULT 1,
  unit_price NUMERIC(10,2) NOT NULL,
  total_price NUMERIC(10,2) NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT INSERT ON public.orders TO anon, authenticated;
GRANT ALL ON public.orders TO service_role;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can place an order" ON public.orders FOR INSERT TO anon, authenticated WITH CHECK (true);

-- Scientist submissions
CREATE TABLE public.scientist_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  scientist_name TEXT NOT NULL,
  email TEXT NOT NULL,
  mix_name TEXT NOT NULL,
  benefit_type TEXT NOT NULL,
  description TEXT NOT NULL,
  ingredients TEXT NOT NULL,
  base_usage TEXT NOT NULL,
  target_price NUMERIC(10,2) NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT INSERT ON public.scientist_submissions TO anon, authenticated;
GRANT ALL ON public.scientist_submissions TO service_role;
ALTER TABLE public.scientist_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit a formula" ON public.scientist_submissions FOR INSERT TO anon, authenticated WITH CHECK (true);

-- Approved mixes (publicly readable marketplace)
CREATE TABLE public.approved_mixes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  mix_name TEXT NOT NULL,
  scientist_name TEXT NOT NULL,
  benefit_type TEXT NOT NULL,
  short_description TEXT NOT NULL,
  full_description TEXT NOT NULL,
  ingredients TEXT NOT NULL,
  scientist_bio TEXT,
  price NUMERIC(10,2) NOT NULL,
  sales_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.approved_mixes TO anon, authenticated;
GRANT ALL ON public.approved_mixes TO service_role;
ALTER TABLE public.approved_mixes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Approved mixes are public" ON public.approved_mixes FOR SELECT TO anon, authenticated USING (true);

-- Contact messages
CREATE TABLE public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  topic TEXT,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT INSERT ON public.contact_messages TO anon, authenticated;
GRANT ALL ON public.contact_messages TO service_role;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can send a message" ON public.contact_messages FOR INSERT TO anon, authenticated WITH CHECK (true);
