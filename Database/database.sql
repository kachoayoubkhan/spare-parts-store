--
-- PostgreSQL database dump
--

\restrict xYMUZxnZeKi95obblV2XfaYsdiaEcZ2r6hDgi2LfaQBCenRhJiO8NAHx20hrCeI

-- Dumped from database version 18.1
-- Dumped by pg_dump version 18.1

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: bookings; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.bookings (
    id integer NOT NULL,
    customer_id integer NOT NULL,
    vehicle_type character varying(100) NOT NULL,
    vehicle_model character varying(150),
    registration_number character varying(50),
    service_type character varying(100) NOT NULL,
    description text,
    preferred_date date NOT NULL,
    preferred_time time without time zone NOT NULL,
    status character varying(50) DEFAULT 'pending'::character varying,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.bookings OWNER TO postgres;

--
-- Name: bookings_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.bookings_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.bookings_id_seq OWNER TO postgres;

--
-- Name: bookings_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.bookings_id_seq OWNED BY public.bookings.id;


--
-- Name: categories; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.categories (
    id integer NOT NULL,
    name character varying(100) NOT NULL,
    description text,
    created_at timestamp without time zone
);


ALTER TABLE public.categories OWNER TO postgres;

--
-- Name: categories_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.categories_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.categories_id_seq OWNER TO postgres;

--
-- Name: categories_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.categories_id_seq OWNED BY public.categories.id;


--
-- Name: customers; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.customers (
    id integer NOT NULL,
    full_name character varying(150) NOT NULL,
    email character varying(150) NOT NULL,
    password_hash character varying(255) NOT NULL,
    phone character varying(20),
    address text,
    city character varying(100),
    created_at timestamp without time zone
);


ALTER TABLE public.customers OWNER TO postgres;

--
-- Name: customers_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.customers_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.customers_id_seq OWNER TO postgres;

--
-- Name: customers_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.customers_id_seq OWNED BY public.customers.id;


--
-- Name: order_items; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.order_items (
    id integer NOT NULL,
    order_id integer NOT NULL,
    product_id integer NOT NULL,
    quantity integer NOT NULL,
    unit_price numeric(10,2) NOT NULL,
    subtotal numeric(10,2) NOT NULL
);


ALTER TABLE public.order_items OWNER TO postgres;

--
-- Name: order_items_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.order_items_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.order_items_id_seq OWNER TO postgres;

--
-- Name: order_items_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.order_items_id_seq OWNED BY public.order_items.id;


--
-- Name: orders; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.orders (
    id integer NOT NULL,
    customer_id integer NOT NULL,
    order_date timestamp without time zone,
    total_amount numeric(10,2) NOT NULL,
    status character varying(50),
    delivery_address text NOT NULL,
    delivery_city character varying(100) NOT NULL,
    phone character varying(20) NOT NULL,
    notes text,
    updated_at timestamp without time zone
);


ALTER TABLE public.orders OWNER TO postgres;

--
-- Name: orders_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.orders_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.orders_id_seq OWNER TO postgres;

--
-- Name: orders_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.orders_id_seq OWNED BY public.orders.id;


--
-- Name: products; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.products (
    id integer NOT NULL,
    name character varying(200) NOT NULL,
    description text,
    category_id integer NOT NULL,
    price numeric(10,2) NOT NULL,
    stock_quantity integer,
    image_url character varying(500),
    brand character varying(100),
    is_active boolean,
    created_at timestamp without time zone,
    updated_at timestamp without time zone
);


ALTER TABLE public.products OWNER TO postgres;

--
-- Name: products_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.products_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.products_id_seq OWNER TO postgres;

--
-- Name: products_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.products_id_seq OWNED BY public.products.id;


--
-- Name: staff; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.staff (
    id integer NOT NULL,
    full_name character varying(150) NOT NULL,
    email character varying(150) NOT NULL,
    password_hash character varying(255) NOT NULL,
    phone character varying(20),
    role character varying(50),
    is_active boolean,
    created_at timestamp without time zone
);


ALTER TABLE public.staff OWNER TO postgres;

--
-- Name: staff_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.staff_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.staff_id_seq OWNER TO postgres;

--
-- Name: staff_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.staff_id_seq OWNED BY public.staff.id;


--
-- Name: bookings id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bookings ALTER COLUMN id SET DEFAULT nextval('public.bookings_id_seq'::regclass);


--
-- Name: categories id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.categories ALTER COLUMN id SET DEFAULT nextval('public.categories_id_seq'::regclass);


--
-- Name: customers id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.customers ALTER COLUMN id SET DEFAULT nextval('public.customers_id_seq'::regclass);


--
-- Name: order_items id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.order_items ALTER COLUMN id SET DEFAULT nextval('public.order_items_id_seq'::regclass);


--
-- Name: orders id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.orders ALTER COLUMN id SET DEFAULT nextval('public.orders_id_seq'::regclass);


--
-- Name: products id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.products ALTER COLUMN id SET DEFAULT nextval('public.products_id_seq'::regclass);


--
-- Name: staff id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.staff ALTER COLUMN id SET DEFAULT nextval('public.staff_id_seq'::regclass);


--
-- Data for Name: bookings; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.bookings (id, customer_id, vehicle_type, vehicle_model, registration_number, service_type, description, preferred_date, preferred_time, status, created_at, updated_at) FROM stdin;
2	1	Bike	2019	GTN 8190	Tuning Service	Detailed Engine Service	2025-12-14	17:00:00	pending	2025-12-13 12:00:39.611249	2025-12-13 12:00:39.611249
1	1	Car	Corolla 2018	ABC-123	Oil Change	Engine oil replacement	2025-01-20	11:00:00	confirmed	2025-12-13 03:57:11.796667	2025-12-13 03:57:11.796667
\.


--
-- Data for Name: categories; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.categories (id, name, description, created_at) FROM stdin;
1	Engine Oil	All types of engine oils	2025-12-12 17:11:26.206218
2	Filters & Spark Plugs	Oil filters, air filters, fuel filters, and spark plugs for cars.	2025-12-14 10:45:35.776007
3	Brake Oil	Brake fluids and hydraulic oils for safe braking systems.	2025-12-14 10:45:35.776007
4	Mechanical Parts	Clutch plates, brake pads, belts, and other mechanical components.	2025-12-14 10:45:35.776007
5	Coolants	Radiator coolants and antifreeze liquids for engine temperature control.	2025-12-14 10:45:35.776007
\.


--
-- Data for Name: customers; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.customers (id, full_name, email, password_hash, phone, address, city, created_at) FROM stdin;
1	Ahmed Khan	ahmed@gmail.com	$2b$12$2nxlktL8eTIqasJuforxr.KaNASlaTQ19pQImet3xWlO/iVrz8LPW	03001234567	Lahore	Lahore	2025-12-12 17:09:17.600239
\.


--
-- Data for Name: order_items; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.order_items (id, order_id, product_id, quantity, unit_price, subtotal) FROM stdin;
1	1	1	2	1200.00	2400.00
3	3	1	1	1200.00	1200.00
4	3	4	1	9200.00	9200.00
5	3	5	1	8800.00	8800.00
6	4	5	1	8800.00	8800.00
7	4	4	1	9200.00	9200.00
\.


--
-- Data for Name: orders; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.orders (id, customer_id, order_date, total_amount, status, delivery_address, delivery_city, phone, notes, updated_at) FROM stdin;
1	1	2025-12-12 17:11:57.368203	2400.00	shipped	Street 21, Lahore	Lahore	03001234567	Quick delivery please	2025-12-12 17:11:57.368203
3	1	2025-12-15 09:48:42.311912	19200.00	pending	Customer Address	City	0300XXXXXXX		2025-12-15 09:48:42.311912
4	1	2025-12-15 19:08:58.49613	18000.00	pending	Customer Address	City	0300XXXXXXX		2025-12-15 19:08:58.49613
\.


--
-- Data for Name: products; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.products (id, name, description, category_id, price, stock_quantity, image_url, brand, is_active, created_at, updated_at) FROM stdin;
12	ZIC X5 5W-30	top quality oil	1	8800.00	90	/products/zic-X5-05w-30.png	ZIC	t	2025-12-14 14:04:58.404042	2025-12-14 14:04:58.404042
1	Honda Engine Oil 20W-50	High quality engine oil	1	1200.00	46	/products/WhatsAppImage2025-05-21at1.18.34AM.png	Honda	t	2025-12-12 17:11:30.78126	2025-12-12 17:11:30.78126
4	Total Quartz 7000 10W-40 Engine Oil (4L)	Premium engine oil designed for gasoline and diesel engines.	1	9200.00	73	/products/TotalQuartz700010W-40Engine Oil(4L).png	Total	t	2025-12-14 10:47:14.178603	2025-12-14 10:47:14.178603
11	Bosch Car Spark Plug	High performance spark plug improving fuel efficiency.	2	2200.00	200	/products/total-quartz-7000-10w-40.png	Bosch	t	2025-12-14 10:47:14.178603	2025-12-14 10:47:14.178603
3	Toyota Corolla Air Filter	Durable air filter ensuring clean airflow for Toyota Corolla engines.	2	1650.00	90	/products/denso-cool-gear-air-filter-for-toyota-corolla-2009-2014-260300-0101-27746528.png	Toyota Genuine	t	2025-12-14 10:47:14.178603	2025-12-14 10:47:14.178603
2	Honda Civic Oil Filter	High quality oil filter compatible with Honda Civic 2016-2021 models.	2	1450.00	120	/products/download.png	Honda Genuine	t	2025-12-14 10:47:14.178603	2025-12-14 10:47:14.178603
7	Toyota Brake Fluid DOT-3	High quality brake fluid suitable for Toyota vehicles.	3	1750.00	130	/products/toyota-genuine-brake-fluid-dot-3-24110772.png	Toyota	t	2025-12-14 10:47:14.178603	2025-12-14 10:47:14.178603
6	Honda Genuine Brake Oil DOT-3	Original Honda brake fluid ensuring safe braking performance.	3	1800.00	140	/products/honda-genuine-brake-fluid-dot-3-05l-105941568.png	Honda	t	2025-12-14 10:47:14.178603	2025-12-14 10:47:14.178603
9	Honda City Clutch Plate	Durable clutch plate for smooth gear shifting.	4	14500.00	30	/products/honda-city-2009-2020-clutch-plate-pressure-plate-set-fcc-japan-80339844.png	Exedy	t	2025-12-14 10:47:14.178603	2025-12-14 10:47:14.178603
8	Suzuki Mehran Front Brake Pads	Reliable front brake pads for Suzuki Mehran.	4	5200.00	50	/products/Slide_mk-brake-front-brake-pad-for-suzuki-mehran-1988-2018-27233601.png	Suzuki Genuine	t	2025-12-14 10:47:14.178603	2025-12-14 10:47:14.178603
10	Universal Car Coolant (Red)	Long-life coolant providing excellent engine cooling.	5	2100.00	100	/products/3b3980d6-93ea-4276-abaa-51325d31a7cc.png	Guard	t	2025-12-14 10:47:14.178603	2025-12-14 10:47:14.178603
5	ZIC A+ 10W-40 Engine Oil (4L)	High-performance engine oil for smooth engine operation.	1	8800.00	58	/products/ZIC.png	ZIC	t	2025-12-14 10:47:14.178603	2025-12-14 10:47:14.178603
\.


--
-- Data for Name: staff; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.staff (id, full_name, email, password_hash, phone, role, is_active, created_at) FROM stdin;
1	admin	admin@gmail.com	$2b$12$rwZA001ME.6X4fDyDpjMVuyWv/QrQzONX2wynlhwM47W/BtGZEtxK	03111078276	admin	t	2025-12-13 18:38:49.327844
\.


--
-- Name: bookings_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.bookings_id_seq', 2, true);


--
-- Name: categories_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.categories_id_seq', 1, true);


--
-- Name: customers_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.customers_id_seq', 1, true);


--
-- Name: order_items_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.order_items_id_seq', 7, true);


--
-- Name: orders_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.orders_id_seq', 4, true);


--
-- Name: products_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.products_id_seq', 12, true);


--
-- Name: staff_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.staff_id_seq', 1, true);


--
-- Name: bookings bookings_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bookings
    ADD CONSTRAINT bookings_pkey PRIMARY KEY (id);


--
-- Name: categories categories_name_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.categories
    ADD CONSTRAINT categories_name_key UNIQUE (name);


--
-- Name: categories categories_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.categories
    ADD CONSTRAINT categories_pkey PRIMARY KEY (id);


--
-- Name: customers customers_email_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.customers
    ADD CONSTRAINT customers_email_key UNIQUE (email);


--
-- Name: customers customers_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.customers
    ADD CONSTRAINT customers_pkey PRIMARY KEY (id);


--
-- Name: order_items order_items_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.order_items
    ADD CONSTRAINT order_items_pkey PRIMARY KEY (id);


--
-- Name: orders orders_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.orders
    ADD CONSTRAINT orders_pkey PRIMARY KEY (id);


--
-- Name: products products_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.products
    ADD CONSTRAINT products_pkey PRIMARY KEY (id);


--
-- Name: staff staff_email_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.staff
    ADD CONSTRAINT staff_email_key UNIQUE (email);


--
-- Name: staff staff_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.staff
    ADD CONSTRAINT staff_pkey PRIMARY KEY (id);


--
-- Name: ix_categories_id; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX ix_categories_id ON public.categories USING btree (id);


--
-- Name: ix_customers_id; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX ix_customers_id ON public.customers USING btree (id);


--
-- Name: ix_order_items_id; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX ix_order_items_id ON public.order_items USING btree (id);


--
-- Name: ix_orders_id; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX ix_orders_id ON public.orders USING btree (id);


--
-- Name: ix_products_id; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX ix_products_id ON public.products USING btree (id);


--
-- Name: ix_staff_id; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX ix_staff_id ON public.staff USING btree (id);


--
-- Name: bookings fk_booking_customer; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bookings
    ADD CONSTRAINT fk_booking_customer FOREIGN KEY (customer_id) REFERENCES public.customers(id) ON DELETE CASCADE;


--
-- Name: order_items order_items_order_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.order_items
    ADD CONSTRAINT order_items_order_id_fkey FOREIGN KEY (order_id) REFERENCES public.orders(id) ON DELETE CASCADE;


--
-- Name: order_items order_items_product_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.order_items
    ADD CONSTRAINT order_items_product_id_fkey FOREIGN KEY (product_id) REFERENCES public.products(id) ON DELETE RESTRICT;


--
-- Name: orders orders_customer_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.orders
    ADD CONSTRAINT orders_customer_id_fkey FOREIGN KEY (customer_id) REFERENCES public.customers(id) ON DELETE CASCADE;


--
-- Name: products products_category_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.products
    ADD CONSTRAINT products_category_id_fkey FOREIGN KEY (category_id) REFERENCES public.categories(id) ON DELETE RESTRICT;


--
-- PostgreSQL database dump complete
--

\unrestrict xYMUZxnZeKi95obblV2XfaYsdiaEcZ2r6hDgi2LfaQBCenRhJiO8NAHx20hrCeI



