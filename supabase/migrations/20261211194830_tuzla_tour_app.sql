SET session_replication_role = replica;

--
-- PostgreSQL database dump
--

-- \restrict WCPCYrlCK823ezBuTdXuNyhtX9PtK1fmQdMzhiUmdzeUaF94k2hWBFc6wvktqAy

-- Dumped from database version 17.6
-- Dumped by pg_dump version 17.6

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

--
-- Data for Name: audit_log_entries; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: custom_oauth_providers; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: flow_state; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: users; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

INSERT INTO "auth"."users" ("instance_id", "id", "aud", "role", "email", "encrypted_password", "email_confirmed_at", "invited_at", "confirmation_token", "confirmation_sent_at", "recovery_token", "recovery_sent_at", "email_change_token_new", "email_change", "email_change_sent_at", "last_sign_in_at", "raw_app_meta_data", "raw_user_meta_data", "is_super_admin", "created_at", "updated_at", "phone", "phone_confirmed_at", "phone_change", "phone_change_token", "phone_change_sent_at", "email_change_token_current", "email_change_confirm_status", "banned_until", "reauthentication_token", "reauthentication_sent_at", "is_sso_user", "deleted_at", "is_anonymous") VALUES
	('00000000-0000-0000-0000-000000000000', 'c418e45e-ffb8-4b42-a7e0-329e0bb5e5be', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-18 12:14:03.921713+00', '{}', '{}', NULL, '2026-11-18 12:14:03.846609+00', '2026-11-18 12:14:03.957496+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', 'd5f9cadc-91dc-4370-8216-85967481a7a5', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-12-08 18:29:02.697948+00', '{}', '{"display_name": "Guest explorer"}', NULL, '2026-12-08 18:29:02.651625+00', '2026-12-08 22:47:23.049579+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', '61e340cd-fbd6-4b92-94b5-65306d50d582', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-12-09 21:07:22.834929+00', '{}', '{"display_name": "Guest explorer"}', NULL, '2026-12-09 21:07:22.794609+00', '2026-12-09 21:07:22.849316+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', '3d118a01-f429-4e2d-99c4-bf667ff366a8', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-12-10 20:04:52.375072+00', '{}', '{"display_name": "Guest explorer"}', NULL, '2026-12-10 20:04:52.303039+00', '2026-12-11 16:28:14.856206+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', '6e4bd0d1-d78e-4331-a2b8-f22e7ca2ea20', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-12-11 16:08:45.391501+00', '{}', '{"display_name": "Guest explorer"}', NULL, '2026-12-11 16:08:45.343356+00', '2026-12-11 17:06:50.574728+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-12-07 17:14:58.15321+00', '{}', '{"display_name": "Guest explorer"}', NULL, '2026-12-07 17:14:58.100938+00', '2026-12-11 17:07:26.857427+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', '6f5a1830-32bd-46c0-8658-20de2fc55d47', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-22 22:10:59.365672+00', '{}', '{"display_name": "Gost istraživač"}', NULL, '2026-11-22 22:10:59.187943+00', '2026-12-10 17:23:05.487049+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', '960d37de-660a-472b-a295-4ac1a520017d', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-22 00:21:25.061188+00', '{}', '{"display_name": "Gost istraživač"}', NULL, '2026-11-22 00:21:24.991107+00', '2026-11-22 07:57:04.484312+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', 'a19656de-5c84-4b48-80f6-aeeb9114d12e', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-20 09:20:53.668093+00', '{}', '{"display_name": "Gost istraživač"}', NULL, '2026-11-20 09:20:53.632506+00', '2026-12-10 19:50:02.897575+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', '67f35a0b-4a17-4da7-bb39-d1f3cf614aaa', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-19 14:13:36.698067+00', '{}', '{}', NULL, '2026-11-19 14:13:36.665541+00', '2026-11-19 14:13:36.705316+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', '070e0f1e-19f5-4668-a663-f4e6a3829c40', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-19 14:13:36.698083+00', '{}', '{}', NULL, '2026-11-19 14:13:36.665541+00', '2026-12-11 18:28:35.885491+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', '6f753340-c0de-449d-acc6-edd8fa10c4fa', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-20 22:30:32.406996+00', '{}', '{"display_name": "Gost istraživač"}', NULL, '2026-11-20 22:30:32.394214+00', '2026-11-20 22:30:32.416355+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', '3969c26f-78de-4aa8-90c1-e143652195a5', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-18 22:27:51.382805+00', '{}', '{}', NULL, '2026-11-18 22:27:51.348529+00', '2026-12-11 00:12:02.449912+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', '061c8dfc-4d13-4dcf-bdc2-a8e12afc553a', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-19 17:07:07.927575+00', '{}', '{}', NULL, '2026-11-19 17:07:07.771867+00', '2026-11-19 17:07:07.965175+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', 'ca34e91d-96c0-473e-be36-d2d43e345951', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-21 13:11:11.379668+00', '{}', '{}', NULL, '2026-11-21 13:11:11.364843+00', '2026-11-21 13:11:11.382802+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', 'a399cc9a-688f-435d-8c1e-d505e48b6969', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-18 12:14:03.921689+00', '{}', '{}', NULL, '2026-11-18 12:14:03.846609+00', '2026-11-19 11:17:47.918454+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', '22d46f5b-df3a-416c-bc3b-2835046f2d73', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-19 14:10:32.555527+00', '{}', '{}', NULL, '2026-11-19 14:10:32.426814+00', '2026-11-19 17:50:26.609074+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', 'babb4181-27dc-471a-a7bb-30bcce4f4ffe', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-28 20:00:35.066543+00', '{}', '{"display_name": "Gost istraživač"}', NULL, '2026-11-28 20:00:35.008823+00', '2026-11-29 00:30:25.427762+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', 'eed3fc6f-ac03-4bae-95bc-6eb7c9dfbab5', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-19 23:23:34.132869+00', '{}', '{"display_name": "Gost istraživač"}', NULL, '2026-11-19 23:23:34.10011+00', '2026-11-20 08:08:44.81936+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', 'da098e84-ccaa-49b6-88dd-49934f4736bc', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-19 14:10:32.555523+00', '{}', '{}', NULL, '2026-11-19 14:10:32.426816+00', '2026-11-19 14:10:32.603928+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', 'b9515092-1ea1-4e56-8a58-00ce6e43c9ff', 'authenticated', 'authenticated', 'asio_tuzla@proton.me', '$2a$10$N1n0DBYzz6tcMnAC7fmRxeDxcNtDZ0ChzHY6rEzhfzLpsFKVPigQm', NULL, NULL, 'b9cd897d969ab0d17843dee17b02a340a5c2b48a5a7ff0e98398b3e8', '2026-11-19 17:54:44.300867+00', '', NULL, '', '', NULL, NULL, '{"provider": "email", "providers": ["email"]}', '{"sub": "b9515092-1ea1-4e56-8a58-00ce6e43c9ff", "email": "asio_tuzla@proton.me", "email_verified": false, "phone_verified": false}', NULL, '2026-11-19 17:54:44.273018+00', '2026-11-19 17:54:44.737422+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, false),
	('00000000-0000-0000-0000-000000000000', 'b32dbfb9-d9d7-4a46-bf94-93b03c17f058', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-18 22:15:42.867531+00', '{}', '{}', NULL, '2026-11-18 22:15:42.788486+00', '2026-11-20 09:04:48.322067+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', 'f18f06da-65ea-4ca1-ab8b-afe84efdd396', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-21 00:30:15.325879+00', '{}', '{}', NULL, '2026-11-21 00:30:15.279847+00', '2026-11-21 00:30:15.341599+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', '86dc7295-f341-4731-a22c-8023d13e851d', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-27 22:41:50.150257+00', '{}', '{"display_name": "Gost istraživač"}', NULL, '2026-11-27 22:41:50.010344+00', '2026-11-27 22:41:50.18197+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', '9308aa62-635c-443a-812a-892cb78453d2', 'authenticated', 'authenticated', 'aiso_tuzla@proton.me', '$2a$10$Eeww4C3ZmbPtKUFHpOmAruCp5tTnBQlomZ3RuWE0/9m.uk5QxzRzO', '2026-11-19 11:27:22.80029+00', NULL, '', '2026-11-19 11:26:26.860037+00', '', NULL, '', '', NULL, '2026-11-19 11:27:22.807856+00', '{"provider": "email", "providers": ["email"]}', '{"sub": "9308aa62-635c-443a-812a-892cb78453d2", "email": "aiso_tuzla@proton.me", "email_verified": true, "phone_verified": false}', NULL, '2026-11-19 11:26:26.815251+00', '2026-11-19 22:19:13.612256+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, false),
	('00000000-0000-0000-0000-000000000000', '5221037b-9edd-46bd-93ed-a1200ed0ab1e', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-23 17:46:03.614868+00', '{}', '{"display_name": "Gost istraživač"}', NULL, '2026-11-23 17:46:03.446973+00', '2026-11-25 14:55:58.564975+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', '77fed865-b982-4dfe-a098-53b735fffd89', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-21 13:05:38.627616+00', '{}', '{}', NULL, '2026-11-21 13:05:38.548306+00', '2026-11-21 13:05:38.651359+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', 'f3eb9982-9297-4ef0-ad1d-9e018827b6e7', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-20 11:53:03.063658+00', '{}', '{}', NULL, '2026-11-20 11:53:03.027185+00', '2026-11-20 11:53:03.075216+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', 'ac44c261-143a-48ca-a7ad-bd9de9ced4e8', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-21 13:08:40.700955+00', '{}', '{}', NULL, '2026-11-21 13:08:40.662078+00', '2026-11-21 13:08:40.706737+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', '00a3cc2f-280c-49a4-836c-97d91a109bee', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-20 14:20:03.714455+00', '{}', '{"display_name": "Gost istraživač"}', NULL, '2026-11-20 14:20:03.675862+00', '2026-11-23 23:51:44.42186+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', '168d2b8e-e783-4542-96f4-981937fb0b7f', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-21 13:09:32.044449+00', '{}', '{}', NULL, '2026-11-21 13:09:32.037684+00', '2026-11-21 13:09:32.046678+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', '068a0049-3abf-46f6-8a96-d9348dba3d87', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-28 00:57:25.988667+00', '{}', '{"display_name": "Gost istraživač"}', NULL, '2026-11-28 00:57:25.953982+00', '2026-12-06 00:09:45.392262+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', 'f96b8296-02e9-4199-98a1-04c8906a1969', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-24 14:20:51.072693+00', '{}', '{"display_name": "Gost istraživač"}', NULL, '2026-11-24 14:20:50.9948+00', '2026-11-24 14:20:51.092593+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', 'c0110ad4-f68d-430b-b1c0-42f9aaf51182', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-21 13:09:58.497213+00', '{}', '{}', NULL, '2026-11-21 13:09:58.492757+00', '2026-11-21 13:09:58.498996+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', '3e461745-badf-48e7-a780-89c2bdd5e75d', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-21 13:10:26.909573+00', '{}', '{}', NULL, '2026-11-21 13:10:26.90637+00', '2026-11-21 13:10:26.911293+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', '23bf03bf-83fa-401c-bea4-8b4ca53e2879', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-21 13:10:45.496581+00', '{}', '{}', NULL, '2026-11-21 13:10:45.417286+00', '2026-11-21 13:10:45.529559+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-20 09:16:05.503113+00', '{}', '{"display_name": "Gost istraživač"}', NULL, '2026-11-20 09:16:05.458096+00', '2026-11-25 11:29:55.364563+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', '61c1ec17-f88a-40b9-9bbf-be49f547d30d', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-22 00:39:24.547054+00', '{}', '{"display_name": "Gost istraživač"}', NULL, '2026-11-22 00:39:24.506725+00', '2026-11-22 00:39:24.554627+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', '4b311a5c-6acb-4d30-972d-80dcfddfac4e', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-22 23:36:43.686216+00', '{}', '{"display_name": "Gost istraživač"}', NULL, '2026-11-22 23:36:43.654081+00', '2026-11-22 23:36:43.694864+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-25 11:53:38.737239+00', '{}', '{"display_name": "Gost istraživač"}', NULL, '2026-11-25 11:53:38.645301+00', '2026-11-25 21:36:43.182343+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', '4b709663-e9d0-45c1-bae3-8616296a80af', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-25 21:49:47.461055+00', '{}', '{"display_name": "Gost istraživač"}', NULL, '2026-11-25 21:49:47.446658+00', '2026-11-27 21:35:04.747883+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', '4d893441-212b-46b0-adae-ae44651070a6', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-25 22:52:13.675469+00', '{}', '{"display_name": "Gost istraživač"}', NULL, '2026-11-25 22:52:13.620301+00', '2026-11-25 22:52:13.693862+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', 'f98c9cfd-fa3f-421a-8da2-8e3227edee31', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-29 23:08:46.134918+00', '{}', '{"display_name": "Gost istraživač"}', NULL, '2026-11-29 23:08:45.963929+00', '2026-11-29 23:08:46.193413+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', 'af2027ae-4d01-4d63-80cd-d953d117439f', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-30 01:06:55.684521+00', '{}', '{"display_name": "Gost istraživač"}', NULL, '2026-11-30 01:06:55.523834+00', '2026-11-30 19:29:06.801275+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', 'cc98682d-ef4a-495a-a7cd-e84e2dd007d8', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-11-30 19:55:43.349437+00', '{}', '{"display_name": "Gost istraživač"}', NULL, '2026-11-30 19:55:43.279337+00', '2026-11-30 19:55:43.365454+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', 'bea11262-4dc6-42fa-bb8e-106c8443e36b', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-12-06 00:11:43.152869+00', '{}', '{"display_name": "Gost istraživač"}', NULL, '2026-12-06 00:11:43.127514+00', '2026-12-07 10:50:32.979156+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', '3ad29eb0-8670-46fd-bca4-a1dbe840212d', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-12-07 18:52:09.440988+00', '{}', '{"display_name": "Guest explorer"}', NULL, '2026-12-07 18:52:09.343188+00', '2026-12-07 18:52:09.457429+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', '895bdfbf-cf17-4355-8636-bb9d3a9f2c62', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-12-09 20:19:50.528555+00', '{}', '{"display_name": "Guest explorer"}', NULL, '2026-12-09 20:19:50.351131+00', '2026-12-09 20:19:50.592247+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', '7b5ee96f-0b69-49c3-8c6f-4d5ebd3088a7', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-12-03 16:16:49.5729+00', '{}', '{"display_name": "Gost istraživač"}', NULL, '2026-12-03 16:16:49.506143+00', '2026-12-03 23:26:48.587571+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-12-01 00:26:01.59536+00', '{}', '{"display_name": "Gost istraživač"}', NULL, '2026-12-01 00:26:01.561315+00', '2026-12-04 00:34:47.573696+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', '34f9789e-3ec4-47c3-b292-4aff61090290', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-12-09 21:23:47.178412+00', '{}', '{"display_name": "Guest explorer"}', NULL, '2026-12-09 21:23:47.137962+00', '2026-12-10 13:25:09.71714+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', 'f195b210-1481-41ec-9372-defb061d973e', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-12-10 20:24:04.364329+00', '{}', '{"display_name": "Guest explorer"}', NULL, '2026-12-10 20:24:04.325777+00', '2026-12-11 14:59:05.393875+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true),
	('00000000-0000-0000-0000-000000000000', 'd3af8388-baaf-4e51-95bf-231486b640dc', 'authenticated', 'authenticated', NULL, '', NULL, NULL, '', NULL, '', NULL, '', '', NULL, '2026-12-11 16:49:13.252636+00', '{}', '{"display_name": "Guest explorer"}', NULL, '2026-12-11 16:49:13.226313+00', '2026-12-11 16:49:13.262845+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, true);


--
-- Data for Name: identities; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

INSERT INTO "auth"."identities" ("provider_id", "user_id", "identity_data", "provider", "last_sign_in_at", "created_at", "updated_at", "id") VALUES
	('9308aa62-635c-443a-812a-892cb78453d2', '9308aa62-635c-443a-812a-892cb78453d2', '{"sub": "9308aa62-635c-443a-812a-892cb78453d2", "email": "aiso_tuzla@proton.me", "email_verified": true, "phone_verified": false}', 'email', '2026-11-19 11:26:26.849802+00', '2026-11-19 11:26:26.849847+00', '2026-11-19 11:26:26.849847+00', '116f4554-b792-4b5d-9f66-1549498177e4'),
	('b9515092-1ea1-4e56-8a58-00ce6e43c9ff', 'b9515092-1ea1-4e56-8a58-00ce6e43c9ff', '{"sub": "b9515092-1ea1-4e56-8a58-00ce6e43c9ff", "email": "asio_tuzla@proton.me", "email_verified": false, "phone_verified": false}', 'email', '2026-11-19 17:54:44.296946+00', '2026-11-19 17:54:44.296993+00', '2026-11-19 17:54:44.296993+00', '58adc8c2-bd99-4ef8-95ca-bd64becf5515');


--
-- Data for Name: instances; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: oauth_clients; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: sessions; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

INSERT INTO "auth"."sessions" ("id", "user_id", "created_at", "updated_at", "factor_id", "aal", "not_after", "refreshed_at", "user_agent", "ip", "tag", "oauth_client_id", "refresh_token_hmac_key", "refresh_token_counter", "scopes") VALUES
	('788209a5-d481-4c29-b7e8-d7903c1ac2f6', 'c418e45e-ffb8-4b42-a7e0-329e0bb5e5be', '2026-11-18 12:14:03.923166+00', '2026-11-18 12:14:03.923166+00', NULL, 'aal1', NULL, NULL, 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('f1e201a7-5514-4142-bb5f-73fefdd25db6', 'b32dbfb9-d9d7-4a46-bf94-93b03c17f058', '2026-11-18 22:15:42.868841+00', '2026-11-20 09:04:48.339664+00', NULL, 'aal1', NULL, '2026-11-20 09:04:48.339559', 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Mobile Safari/537.36', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('d66358cc-52df-44df-8975-e771b70a5013', 'f3eb9982-9297-4ef0-ad1d-9e018827b6e7', '2026-11-20 11:53:03.06379+00', '2026-11-20 11:53:03.06379+00', NULL, 'aal1', NULL, NULL, 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:160.0) Gecko/20100101 Firefox/160.0', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('4bfbe69a-c3d5-46d5-953d-a94b6cbc0a51', '61c1ec17-f88a-40b9-9bbf-be49f547d30d', '2026-11-22 00:39:24.549043+00', '2026-11-22 00:39:24.549043+00', NULL, 'aal1', NULL, NULL, 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Mobile Safari/537.36', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('58b91ba4-10f2-48b7-a02c-7937bbc0b3c3', '960d37de-660a-472b-a295-4ac1a520017d', '2026-11-22 00:21:25.062138+00', '2026-11-22 07:57:04.50674+00', NULL, 'aal1', NULL, '2026-11-22 07:57:04.506633', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('2425f760-720f-4482-b9fe-de4d423952ef', 'da098e84-ccaa-49b6-88dd-49934f4736bc', '2026-11-19 14:10:32.558798+00', '2026-11-19 14:10:32.558798+00', NULL, 'aal1', NULL, NULL, 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('b0425792-b3aa-4dcd-8bc3-a5974961332d', '67f35a0b-4a17-4da7-bb39-d1f3cf614aaa', '2026-11-19 14:13:36.699606+00', '2026-11-19 14:13:36.699606+00', NULL, 'aal1', NULL, NULL, 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('0944c2eb-ecee-441e-a491-87359f895121', '00a3cc2f-280c-49a4-836c-97d91a109bee', '2026-11-20 14:20:03.716095+00', '2026-11-23 23:51:44.442972+00', NULL, 'aal1', NULL, '2026-11-23 23:51:44.442871', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:160.0) Gecko/20100101 Firefox/160.0', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('7424c1d2-0de3-49da-905f-aede83e5e8e3', '22d46f5b-df3a-416c-bc3b-2835046f2d73', '2026-11-19 14:10:32.557203+00', '2026-11-19 17:50:26.612644+00', NULL, 'aal1', NULL, '2026-11-19 17:50:26.612555', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('8d3fbba6-3734-4132-9533-f0594bb6be4e', 'bea11262-4dc6-42fa-bb8e-106c8443e36b', '2026-12-06 00:11:43.155732+00', '2026-12-07 10:50:32.997475+00', NULL, 'aal1', NULL, '2026-12-07 10:50:32.9974', 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Mobile Safari/537.36', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('9f31bd98-e98c-474f-bb74-99bd58d5ac5c', 'ec7e5a75-d26d-4972-997f-0835ff57af62', '2026-11-20 09:16:05.505144+00', '2026-11-25 11:29:55.392527+00', NULL, 'aal1', NULL, '2026-11-25 11:29:55.392397', 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Mobile Safari/537.36', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('f0010466-0282-481c-b478-c4630de2fe42', '6f753340-c0de-449d-acc6-edd8fa10c4fa', '2026-11-20 22:30:32.407081+00', '2026-11-20 22:30:32.407081+00', NULL, 'aal1', NULL, NULL, 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Mobile Safari/537.36', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('5ffd6c77-1dcb-4063-9ae3-96ad16b87124', '9308aa62-635c-443a-812a-892cb78453d2', '2026-11-19 11:27:22.809815+00', '2026-11-19 22:19:13.632316+00', NULL, 'aal1', NULL, '2026-11-19 22:19:13.632221', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('1349ef02-5c49-42db-a7d2-1ff736e6adf7', 'f18f06da-65ea-4ca1-ab8b-afe84efdd396', '2026-11-21 00:30:15.327894+00', '2026-11-21 00:30:15.327894+00', NULL, 'aal1', NULL, NULL, 'node', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('a6c87f53-a391-42e2-bce3-5ede61b218a4', '77fed865-b982-4dfe-a098-53b735fffd89', '2026-11-21 13:05:38.629632+00', '2026-11-21 13:05:38.629632+00', NULL, 'aal1', NULL, NULL, 'node', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('58c56e34-3188-4534-8da9-bd17c0b35c8a', '4b311a5c-6acb-4d30-972d-80dcfddfac4e', '2026-11-22 23:36:43.687959+00', '2026-11-22 23:36:43.687959+00', NULL, 'aal1', NULL, NULL, 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('d3976b8f-4fb1-40ee-994b-6c18273dc546', '7b5ee96f-0b69-49c3-8c6f-4d5ebd3088a7', '2026-12-03 16:16:49.574071+00', '2026-12-03 23:26:48.589041+00', NULL, 'aal1', NULL, '2026-12-03 23:26:48.58892', 'Mozilla/5.0 (Linux; Android 14; SM-S931B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Mobile Safari/537.36', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('d649aa55-f09e-467d-a834-d9e7121d8c01', 'eed3fc6f-ac03-4bae-95bc-6eb7c9dfbab5', '2026-11-19 23:23:34.134321+00', '2026-11-20 08:08:44.844497+00', NULL, 'aal1', NULL, '2026-11-20 08:08:44.844403', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('c45916af-6181-42d9-9874-64cb6ba19fbd', 'ac44c261-143a-48ca-a7ad-bd9de9ced4e8', '2026-11-21 13:08:40.701058+00', '2026-11-21 13:08:40.701058+00', NULL, 'aal1', NULL, NULL, 'node', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('45d9e0f0-ad57-4a4a-b295-c0a399abbc30', '168d2b8e-e783-4542-96f4-981937fb0b7f', '2026-11-21 13:09:32.044535+00', '2026-11-21 13:09:32.044535+00', NULL, 'aal1', NULL, NULL, 'node', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('40b4aed2-0752-4f77-846f-bdcf5aceaa62', 'c0110ad4-f68d-430b-b1c0-42f9aaf51182', '2026-11-21 13:09:58.497294+00', '2026-11-21 13:09:58.497294+00', NULL, 'aal1', NULL, NULL, 'node', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('b46f41e8-e11b-4075-9697-24751cba491f', '3e461745-badf-48e7-a780-89c2bdd5e75d', '2026-11-21 13:10:26.909711+00', '2026-11-21 13:10:26.909711+00', NULL, 'aal1', NULL, NULL, 'node', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('3436ee3c-0807-426a-8206-7750801f99f6', '23bf03bf-83fa-401c-bea4-8b4ca53e2879', '2026-11-21 13:10:45.496698+00', '2026-11-21 13:10:45.496698+00', NULL, 'aal1', NULL, NULL, 'node', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('7edd30e1-087c-4dcb-86cd-80dbef2e1584', 'ca34e91d-96c0-473e-be36-d2d43e345951', '2026-11-21 13:11:11.379798+00', '2026-11-21 13:11:11.379798+00', NULL, 'aal1', NULL, NULL, 'node', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('3a871e11-d8ad-4fcb-97af-24f7f57e98cc', '4b709663-e9d0-45c1-bae3-8616296a80af', '2026-11-25 21:49:47.462203+00', '2026-11-27 21:35:04.766573+00', NULL, 'aal1', NULL, '2026-11-27 21:35:04.766474', 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Mobile Safari/537.36', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('098d9da6-6fe5-4429-a80e-add2e3210bdc', '5221037b-9edd-46bd-93ed-a1200ed0ab1e', '2026-11-23 17:46:03.616894+00', '2026-11-25 14:55:58.582476+00', NULL, 'aal1', NULL, '2026-11-25 14:55:58.582385', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('261aee27-1439-4d70-9e9f-1422fc98bed1', '6f5a1830-32bd-46c0-8658-20de2fc55d47', '2026-11-22 22:10:59.367046+00', '2026-12-10 17:23:05.5068+00', NULL, 'aal1', NULL, '2026-12-10 17:23:05.506687', 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('644c78c7-9941-4286-a84e-3eb4b0dd707b', 'f96b8296-02e9-4199-98a1-04c8906a1969', '2026-11-24 14:20:51.07452+00', '2026-11-24 14:20:51.07452+00', NULL, 'aal1', NULL, NULL, 'Mozilla/5.0 (Linux; Android 17; sdk_gphone64_x86_64 Build/CE2A.260420.051.A2; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/157.0.8103.38 Mobile Safari/537.36', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('61cbc804-f01c-4417-aa90-06ac26e9d56a', 'babb4181-27dc-471a-a7bb-30bcce4f4ffe', '2026-11-28 20:00:35.068595+00', '2026-11-29 00:30:25.452061+00', NULL, 'aal1', NULL, '2026-11-29 00:30:25.451941', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('0eebcad3-9f44-4347-b109-9f976a68f860', '86dc7295-f341-4731-a22c-8023d13e851d', '2026-11-27 22:41:50.152192+00', '2026-11-27 22:41:50.152192+00', NULL, 'aal1', NULL, NULL, 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:161.0) Gecko/20100101 Firefox/161.0', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('e5f6083f-c138-4e8f-9048-b6ead17f9379', 'af2027ae-4d01-4d63-80cd-d953d117439f', '2026-11-30 01:06:55.685631+00', '2026-11-30 19:29:06.816162+00', NULL, 'aal1', NULL, '2026-11-30 19:29:06.816091', 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Mobile Safari/537.36', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('270146de-48ae-44bb-a25d-0d06c4699124', 'cc98682d-ef4a-495a-a7cd-e84e2dd007d8', '2026-11-30 19:55:43.350628+00', '2026-11-30 19:55:43.350628+00', NULL, 'aal1', NULL, NULL, 'Mozilla/5.0 (Linux; Android 16; Redmi Note 13 Pro Build/BP2A.250605.031.A3) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/135.0.7049.79 Mobile Safari/537.36 XiaoMi/MiuiBrowser/14.67.2-gn', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('181a7bf3-ce2c-4e8e-822f-555952f45b7f', 'd5f9cadc-91dc-4370-8216-85967481a7a5', '2026-12-08 18:29:02.698543+00', '2026-12-08 22:47:23.065708+00', NULL, 'aal1', NULL, '2026-12-08 22:47:23.065635', 'Mozilla/5.0 (Linux; Android 14; SM-S931B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Mobile Safari/537.36', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('da603a67-227d-4049-9ac9-ba907568679a', '4d893441-212b-46b0-adae-ae44651070a6', '2026-11-25 22:52:13.680602+00', '2026-11-25 22:52:13.680602+00', NULL, 'aal1', NULL, NULL, 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7', '3969c26f-78de-4aa8-90c1-e143652195a5', '2026-11-18 22:27:51.384121+00', '2026-12-11 00:12:02.468141+00', NULL, 'aal1', NULL, '2026-12-11 00:12:02.468048', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:162.0) Gecko/20100101 Firefox/162.0', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('88d7c679-d196-4ea3-bc21-dce261d2991d', 'f98c9cfd-fa3f-421a-8da2-8e3227edee31', '2026-11-29 23:08:46.136113+00', '2026-11-29 23:08:46.136113+00', NULL, 'aal1', NULL, NULL, 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:161.0) Gecko/20100101 Firefox/161.0', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('a2ee2cb8-25ea-4232-8855-1976161509cc', '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', '2026-12-01 00:26:01.5965+00', '2026-12-04 00:34:47.595505+00', NULL, 'aal1', NULL, '2026-12-04 00:34:47.595307', 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Mobile Safari/537.36', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('1d2c5ddd-25f9-4481-b872-9c0219b9ee45', 'a19656de-5c84-4b48-80f6-aeeb9114d12e', '2026-11-20 09:20:53.669726+00', '2026-12-10 19:50:02.92063+00', NULL, 'aal1', NULL, '2026-12-10 19:50:02.915833', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('ab4c4d47-3e22-4596-aabb-0c5536f7a4a5', '3ad29eb0-8670-46fd-bca4-a1dbe840212d', '2026-12-07 18:52:09.441131+00', '2026-12-07 18:52:09.441131+00', NULL, 'aal1', NULL, NULL, 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:161.0) Gecko/20100101 Firefox/161.0', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('b8f361db-481e-436e-a023-f2a5de834057', 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', '2026-12-07 17:14:58.154339+00', '2026-12-11 17:07:26.858905+00', NULL, 'aal1', NULL, '2026-12-11 17:07:26.858785', 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Mobile Safari/537.36', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('b1f81c91-8b7b-468a-9562-7fb342029bb3', '070e0f1e-19f5-4668-a663-f4e6a3829c40', '2026-11-19 14:13:36.699565+00', '2026-12-11 18:28:35.90047+00', NULL, 'aal1', NULL, '2026-12-11 18:28:35.900369', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('98c5c2eb-724a-4ca6-b791-23f83f73cbe8', '895bdfbf-cf17-4355-8636-bb9d3a9f2c62', '2026-12-09 20:19:50.530845+00', '2026-12-09 20:19:50.530845+00', NULL, 'aal1', NULL, NULL, 'Mozilla/5.0 (X11; Linux x86_64; rv:161.0) Gecko/20100101 Firefox/161.0', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('8e4fab54-0b0d-4172-bc0d-781e7e5017c6', '61e340cd-fbd6-4b92-94b5-65306d50d582', '2026-12-09 21:07:22.836174+00', '2026-12-09 21:07:22.836174+00', NULL, 'aal1', NULL, NULL, 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Mobile Safari/537.36', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('0b75281f-95d7-4fbf-9796-125b1f138adb', '34f9789e-3ec4-47c3-b292-4aff61090290', '2026-12-09 21:23:47.180107+00', '2026-12-10 13:25:09.733316+00', NULL, 'aal1', NULL, '2026-12-10 13:25:09.733235', 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Mobile Safari/537.36', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('c63d0fd3-3c24-4564-8781-f73f0ed8c8bb', 'f195b210-1481-41ec-9372-defb061d973e', '2026-12-10 20:24:04.365517+00', '2026-12-11 14:59:05.408298+00', NULL, 'aal1', NULL, '2026-12-11 14:59:05.408218', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:162.0) Gecko/20100101 Firefox/162.0', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('c07d6936-58c7-4559-b7f3-e357e909314a', '3d118a01-f429-4e2d-99c4-bf667ff366a8', '2026-12-10 20:04:52.376264+00', '2026-12-11 16:28:14.871145+00', NULL, 'aal1', NULL, '2026-12-11 16:28:14.871063', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36 Edg/158.0.0.0', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('26f4cc39-bf15-4ccc-b858-cc4207b3a9b0', 'd3af8388-baaf-4e51-95bf-231486b640dc', '2026-12-11 16:49:13.253758+00', '2026-12-11 16:49:13.253758+00', NULL, 'aal1', NULL, NULL, 'Mozilla/5.0 (Linux; Android 13; SM-A715F Build/TP1A.220624.014; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/158.0.8127.92 Mobile Safari/537.36 PiBrowser/1.19.0', '77.239.16.144', NULL, NULL, NULL, NULL, NULL),
	('01aff504-4964-40e0-9df1-8e3f8f0f85f8', '6e4bd0d1-d78e-4331-a2b8-f22e7ca2ea20', '2026-12-11 16:08:45.392786+00', '2026-12-11 17:06:50.592751+00', NULL, 'aal1', NULL, '2026-12-11 17:06:50.592665', 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Mobile Safari/537.36', '77.239.16.144', NULL, NULL, NULL, NULL, NULL);


--
-- Data for Name: mfa_amr_claims; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

INSERT INTO "auth"."mfa_amr_claims" ("session_id", "created_at", "updated_at", "authentication_method", "id") VALUES
	('788209a5-d481-4c29-b7e8-d7903c1ac2f6', '2026-11-18 12:14:03.95892+00', '2026-11-18 12:14:03.95892+00', 'anonymous', '83002835-894d-4f24-9097-538a054f8305'),
	('f1e201a7-5514-4142-bb5f-73fefdd25db6', '2026-11-18 22:15:42.892662+00', '2026-11-18 22:15:42.892662+00', 'anonymous', 'd86b0663-e777-4355-9f2f-f67a509157fb'),
	('3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7', '2026-11-18 22:27:51.389349+00', '2026-11-18 22:27:51.389349+00', 'anonymous', '7f5ed93c-6655-42ec-bf9b-3aa33f106d11'),
	('5ffd6c77-1dcb-4063-9ae3-96ad16b87124', '2026-11-19 11:27:22.829219+00', '2026-11-19 11:27:22.829219+00', 'otp', '75561635-a5d8-40c6-b4fc-46eec4ef4e3f'),
	('2425f760-720f-4482-b9fe-de4d423952ef', '2026-11-19 14:10:32.605436+00', '2026-11-19 14:10:32.605436+00', 'anonymous', 'b00d2071-35d1-4142-bd10-a61d2785b099'),
	('7424c1d2-0de3-49da-905f-aede83e5e8e3', '2026-11-19 14:10:32.605435+00', '2026-11-19 14:10:32.605435+00', 'anonymous', '2580f347-7342-45c7-8a0b-398559d0d254'),
	('b0425792-b3aa-4dcd-8bc3-a5974961332d', '2026-11-19 14:13:36.705853+00', '2026-11-19 14:13:36.705853+00', 'anonymous', '2f842c8a-5bd7-417f-984a-a924691affd9'),
	('b1f81c91-8b7b-468a-9562-7fb342029bb3', '2026-11-19 14:13:36.705842+00', '2026-11-19 14:13:36.705842+00', 'anonymous', '90bb5441-c89d-4584-a915-477d37ce837d'),
	('d649aa55-f09e-467d-a834-d9e7121d8c01', '2026-11-19 23:23:34.149795+00', '2026-11-19 23:23:34.149795+00', 'anonymous', '0924f225-54b2-4469-a8cf-400040a21a35'),
	('9f31bd98-e98c-474f-bb74-99bd58d5ac5c', '2026-11-20 09:16:05.51907+00', '2026-11-20 09:16:05.51907+00', 'anonymous', '9b66aee8-418f-4481-9a10-fab433c122b9'),
	('1d2c5ddd-25f9-4481-b872-9c0219b9ee45', '2026-11-20 09:20:53.675302+00', '2026-11-20 09:20:53.675302+00', 'anonymous', 'c853d9b7-ce55-433c-842f-4c1e5fdacb89'),
	('d66358cc-52df-44df-8975-e771b70a5013', '2026-11-20 11:53:03.075772+00', '2026-11-20 11:53:03.075772+00', 'anonymous', '297608d8-5f82-46b9-bf9e-c53a7b9df492'),
	('0944c2eb-ecee-441e-a491-87359f895121', '2026-11-20 14:20:03.743082+00', '2026-11-20 14:20:03.743082+00', 'anonymous', '0bbe45ba-b0f1-4f45-a67c-b5af0b7ef4a2'),
	('f0010466-0282-481c-b478-c4630de2fe42', '2026-11-20 22:30:32.41688+00', '2026-11-20 22:30:32.41688+00', 'anonymous', '4a464e3d-3809-4aeb-aea8-03aa05207753'),
	('1349ef02-5c49-42db-a7d2-1ff736e6adf7', '2026-11-21 00:30:15.342958+00', '2026-11-21 00:30:15.342958+00', 'anonymous', '658df3cd-412a-4d7f-ba7a-a22b564d3d82'),
	('a6c87f53-a391-42e2-bce3-5ede61b218a4', '2026-11-21 13:05:38.653053+00', '2026-11-21 13:05:38.653053+00', 'anonymous', 'af1595b7-05f5-4c8a-8e3b-b1616d1bbdef'),
	('c45916af-6181-42d9-9874-64cb6ba19fbd', '2026-11-21 13:08:40.70801+00', '2026-11-21 13:08:40.70801+00', 'anonymous', '76250ddc-e282-439e-af7b-f456ce50464d'),
	('45d9e0f0-ad57-4a4a-b295-c0a399abbc30', '2026-11-21 13:09:32.047039+00', '2026-11-21 13:09:32.047039+00', 'anonymous', 'd3300ebd-3db1-4f16-852c-96e4c4566ef2'),
	('40b4aed2-0752-4f77-846f-bdcf5aceaa62', '2026-11-21 13:09:58.499336+00', '2026-11-21 13:09:58.499336+00', 'anonymous', 'b4a6e2b8-ea0c-4705-94b3-6b025180f955'),
	('b46f41e8-e11b-4075-9697-24751cba491f', '2026-11-21 13:10:26.91164+00', '2026-11-21 13:10:26.91164+00', 'anonymous', '8fe1bc2c-b011-4c7f-9dd7-f55585fd3efc'),
	('3436ee3c-0807-426a-8206-7750801f99f6', '2026-11-21 13:10:45.530216+00', '2026-11-21 13:10:45.530216+00', 'anonymous', 'c1bf36bb-41c1-487c-b916-ef51042dac35'),
	('7edd30e1-087c-4dcb-86cd-80dbef2e1584', '2026-11-21 13:11:11.38319+00', '2026-11-21 13:11:11.38319+00', 'anonymous', 'fec8f91f-82ba-4e2b-b182-2443763e690e'),
	('58b91ba4-10f2-48b7-a02c-7937bbc0b3c3', '2026-11-22 00:21:25.087273+00', '2026-11-22 00:21:25.087273+00', 'anonymous', 'e07f80f7-dd3e-49a4-a128-a59789013dbc'),
	('4bfbe69a-c3d5-46d5-953d-a94b6cbc0a51', '2026-11-22 00:39:24.555893+00', '2026-11-22 00:39:24.555893+00', 'anonymous', '48010ab3-bae3-4828-b44e-8d1d924acf42'),
	('261aee27-1439-4d70-9e9f-1422fc98bed1', '2026-11-22 22:10:59.405985+00', '2026-11-22 22:10:59.405985+00', 'anonymous', 'e35aabe8-30e3-462e-8ca5-f6fc945cc9ae'),
	('58c56e34-3188-4534-8da9-bd17c0b35c8a', '2026-11-22 23:36:43.696045+00', '2026-11-22 23:36:43.696045+00', 'anonymous', '719eb896-5ad8-4d1a-9827-1386270a1135'),
	('098d9da6-6fe5-4429-a80e-add2e3210bdc', '2026-11-23 17:46:03.660488+00', '2026-11-23 17:46:03.660488+00', 'anonymous', 'a8850d95-7edc-4bf9-818c-4f5745c9d6dc'),
	('644c78c7-9941-4286-a84e-3eb4b0dd707b', '2026-11-24 14:20:51.093941+00', '2026-11-24 14:20:51.093941+00', 'anonymous', '9253e6ee-e0b2-48dd-8608-6ec2d996d484'),
	('3a871e11-d8ad-4fcb-97af-24f7f57e98cc', '2026-11-25 21:49:47.477589+00', '2026-11-25 21:49:47.477589+00', 'anonymous', 'a27e102f-c9cd-4ddc-aaee-79c5d24b7ff1'),
	('da603a67-227d-4049-9ac9-ba907568679a', '2026-11-25 22:52:13.695185+00', '2026-11-25 22:52:13.695185+00', 'anonymous', '6c63240f-d85e-418c-b878-375ed6ea8b58'),
	('0eebcad3-9f44-4347-b109-9f976a68f860', '2026-11-27 22:41:50.183275+00', '2026-11-27 22:41:50.183275+00', 'anonymous', '586332c8-eeb2-4d0f-a1cd-7c18cbfbf7be'),
	('61cbc804-f01c-4417-aa90-06ac26e9d56a', '2026-11-28 20:00:35.084534+00', '2026-11-28 20:00:35.084534+00', 'anonymous', '00c9748f-1d86-4ebb-8d51-dcfbb79ecf3d'),
	('88d7c679-d196-4ea3-bc21-dce261d2991d', '2026-11-29 23:08:46.194897+00', '2026-11-29 23:08:46.194897+00', 'anonymous', '220ad717-5aa6-4e68-84a7-93c0fad7158f'),
	('e5f6083f-c138-4e8f-9048-b6ead17f9379', '2026-11-30 01:06:55.72804+00', '2026-11-30 01:06:55.72804+00', 'anonymous', 'db2155be-efa4-4b44-a313-1bdcc472c7df'),
	('270146de-48ae-44bb-a25d-0d06c4699124', '2026-11-30 19:55:43.370291+00', '2026-11-30 19:55:43.370291+00', 'anonymous', '8f4d59e0-8659-432e-8cb2-617524f6773a'),
	('a2ee2cb8-25ea-4232-8855-1976161509cc', '2026-12-01 00:26:01.607754+00', '2026-12-01 00:26:01.607754+00', 'anonymous', '5610c8fa-ffb7-4ee7-a98f-40eed2a17661'),
	('d3976b8f-4fb1-40ee-994b-6c18273dc546', '2026-12-03 16:16:49.586603+00', '2026-12-03 16:16:49.586603+00', 'anonymous', 'a49e8b1c-fb40-4ca7-8300-0e22d782cbf7'),
	('8d3fbba6-3734-4132-9533-f0594bb6be4e', '2026-12-06 00:11:43.17586+00', '2026-12-06 00:11:43.17586+00', 'anonymous', '461b93da-fae6-40f6-9730-1fb336de45c5'),
	('b8f361db-481e-436e-a023-f2a5de834057', '2026-12-07 17:14:58.169615+00', '2026-12-07 17:14:58.169615+00', 'anonymous', '1fa89b1d-380e-4463-93d4-bc02466be971'),
	('ab4c4d47-3e22-4596-aabb-0c5536f7a4a5', '2026-12-07 18:52:09.458817+00', '2026-12-07 18:52:09.458817+00', 'anonymous', '54e416d7-ac2d-423d-b6f7-d61d887b35ba'),
	('181a7bf3-ce2c-4e8e-822f-555952f45b7f', '2026-12-08 18:29:02.710318+00', '2026-12-08 18:29:02.710318+00', 'anonymous', '2a58f135-6a1c-498a-a667-160a20fc5836'),
	('98c5c2eb-724a-4ca6-b791-23f83f73cbe8', '2026-12-09 20:19:50.593642+00', '2026-12-09 20:19:50.593642+00', 'anonymous', '75c17a10-7378-4e8a-9d58-c990116dad6b'),
	('8e4fab54-0b0d-4172-bc0d-781e7e5017c6', '2026-12-09 21:07:22.850546+00', '2026-12-09 21:07:22.850546+00', 'anonymous', '947d6f5d-35dc-40b7-95b2-58a38cd54b6d'),
	('0b75281f-95d7-4fbf-9796-125b1f138adb', '2026-12-09 21:23:47.191686+00', '2026-12-09 21:23:47.191686+00', 'anonymous', '5e5abf8b-ba75-44a7-b947-18fd92f0e02d'),
	('c07d6936-58c7-4559-b7f3-e357e909314a', '2026-12-10 20:04:52.394166+00', '2026-12-10 20:04:52.394166+00', 'anonymous', 'cb58d38e-8dee-4be9-9fdf-55a767dd2952'),
	('c63d0fd3-3c24-4564-8781-f73f0ed8c8bb', '2026-12-10 20:24:04.371991+00', '2026-12-10 20:24:04.371991+00', 'anonymous', '3d60c839-9545-4017-a0f9-e8252c39b6b1'),
	('01aff504-4964-40e0-9df1-8e3f8f0f85f8', '2026-12-11 16:08:45.418448+00', '2026-12-11 16:08:45.418448+00', 'anonymous', '716a802f-e7a0-45b9-a9eb-38282b489f16'),
	('26f4cc39-bf15-4ccc-b858-cc4207b3a9b0', '2026-12-11 16:49:13.26416+00', '2026-12-11 16:49:13.26416+00', 'anonymous', 'dfd2d768-13b8-4b5a-81d3-1e1bf5a1e3a8');


--
-- Data for Name: mfa_factors; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: mfa_challenges; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: mfa_recovery_code_sets; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: mfa_recovery_codes; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: oauth_authorizations; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: oauth_client_states; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: oauth_consents; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: one_time_tokens; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

INSERT INTO "auth"."one_time_tokens" ("id", "user_id", "token_type", "token_hash", "relates_to", "created_at", "updated_at", "expires_at", "link_token_hash") VALUES
	('d655de27-50ce-4737-8d3c-d36873f4b036', 'b9515092-1ea1-4e56-8a58-00ce6e43c9ff', 'confirmation_token', 'b9cd897d969ab0d17843dee17b02a340a5c2b48a5a7ff0e98398b3e8', 'asio_tuzla@proton.me', '2026-11-19 17:54:44.749657', '2026-11-19 17:54:44.749657', NULL, NULL);


--
-- Data for Name: refresh_tokens; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

INSERT INTO "auth"."refresh_tokens" ("instance_id", "id", "token", "user_id", "revoked", "created_at", "updated_at", "parent", "session_id") VALUES
	('00000000-0000-0000-0000-000000000000', 1, 'eitvkw67tctc', 'c418e45e-ffb8-4b42-a7e0-329e0bb5e5be', false, '2026-11-18 12:14:03.941395+00', '2026-11-18 12:14:03.941395+00', NULL, '788209a5-d481-4c29-b7e8-d7903c1ac2f6'),
	('00000000-0000-0000-0000-000000000000', 163, 'rtxwx3df2ja7', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-11-30 22:14:30.208461+00', '2026-12-01 10:23:29.301811+00', 'qek37cymzljv', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 83, 'yw4lxs44ayzb', 'ec7e5a75-d26d-4972-997f-0835ff57af62', true, '2026-11-23 19:39:39.702077+00', '2026-11-23 22:44:46.535804+00', 'qrjohdmbxlw6', '9f31bd98-e98c-474f-bb74-99bd58d5ac5c'),
	('00000000-0000-0000-0000-000000000000', 164, 'wcjtcasaxoan', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-11-30 22:37:06.722144+00', '2026-12-01 11:35:12.041202+00', 'eah23nfou4fw', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 86, 'ugacxxpto5v2', '5221037b-9edd-46bd-93ed-a1200ed0ab1e', true, '2026-11-23 23:55:00.379199+00', '2026-11-24 09:29:05.683774+00', 'oz5o3reirv4e', '098d9da6-6fe5-4429-a80e-add2e3210bdc'),
	('00000000-0000-0000-0000-000000000000', 89, 'jidokizinmlb', '5221037b-9edd-46bd-93ed-a1200ed0ab1e', true, '2026-11-24 12:35:35.960193+00', '2026-11-24 13:33:35.968089+00', 'dgjagl7lajbx', '098d9da6-6fe5-4429-a80e-add2e3210bdc'),
	('00000000-0000-0000-0000-000000000000', 242, 'vwwhbsvz4yq2', 'd5f9cadc-91dc-4370-8216-85967481a7a5', true, '2026-12-08 21:00:10.932855+00', '2026-12-08 22:47:23.036925+00', 'legbpxbz7ycb', '181a7bf3-ce2c-4e8e-822f-555952f45b7f'),
	('00000000-0000-0000-0000-000000000000', 246, 'kjsixrelzd3c', 'd5f9cadc-91dc-4370-8216-85967481a7a5', false, '2026-12-08 22:47:23.045634+00', '2026-12-08 22:47:23.045634+00', 'vwwhbsvz4yq2', '181a7bf3-ce2c-4e8e-822f-555952f45b7f'),
	('00000000-0000-0000-0000-000000000000', 92, 'ruef7uhpy2o5', '5221037b-9edd-46bd-93ed-a1200ed0ab1e', true, '2026-11-24 15:17:44.525937+00', '2026-11-24 17:55:13.256733+00', 'nycc6yhdbo4a', '098d9da6-6fe5-4429-a80e-add2e3210bdc'),
	('00000000-0000-0000-0000-000000000000', 94, 'lnwoajg5rgc3', 'ec7e5a75-d26d-4972-997f-0835ff57af62', true, '2026-11-24 17:40:19.828392+00', '2026-11-24 19:57:00.646822+00', 'hnriwukefdpq', '9f31bd98-e98c-474f-bb74-99bd58d5ac5c'),
	('00000000-0000-0000-0000-000000000000', 96, '2zin2owkbiqj', 'ec7e5a75-d26d-4972-997f-0835ff57af62', true, '2026-11-24 19:57:00.661903+00', '2026-11-24 23:00:44.340946+00', 'lnwoajg5rgc3', '9f31bd98-e98c-474f-bb74-99bd58d5ac5c'),
	('00000000-0000-0000-0000-000000000000', 248, 'g55otct2dte3', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-12-09 10:31:39.053978+00', '2026-12-09 11:30:09.624572+00', '44yfz6tsnsvp', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 252, 'lbdsy3lflchi', '895bdfbf-cf17-4355-8636-bb9d3a9f2c62', false, '2026-12-09 20:19:50.560666+00', '2026-12-09 20:19:50.560666+00', NULL, '98c5c2eb-724a-4ca6-b791-23f83f73cbe8'),
	('00000000-0000-0000-0000-000000000000', 250, 'mah33ko56w7s', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-12-09 12:28:39.923108+00', '2026-12-09 20:27:23.414617+00', 'cknwbdvbmlwc', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 103, 'qmrdh2py4nbh', '5221037b-9edd-46bd-93ed-a1200ed0ab1e', false, '2026-11-25 14:55:58.562483+00', '2026-11-25 14:55:58.562483+00', 'bl2t2nytc5zs', '098d9da6-6fe5-4429-a80e-add2e3210bdc'),
	('00000000-0000-0000-0000-000000000000', 254, 'nsplf73xv5dy', '6f5a1830-32bd-46c0-8658-20de2fc55d47', true, '2026-12-09 20:58:24.65874+00', '2026-12-10 17:23:05.464347+00', 'mi4zjs7tznc4', '261aee27-1439-4d70-9e9f-1422fc98bed1'),
	('00000000-0000-0000-0000-000000000000', 105, 'bwsbqlx4vxmz', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-11-25 21:21:39.10619+00', '2026-11-25 22:23:28.839345+00', 'xrvt4d55rsru', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 109, 'wp4kwr63f5m7', '4d893441-212b-46b0-adae-ae44651070a6', false, '2026-11-25 22:52:13.691423+00', '2026-11-25 22:52:13.691423+00', NULL, 'da603a67-227d-4049-9ac9-ba907568679a'),
	('00000000-0000-0000-0000-000000000000', 107, 'guftn64w22af', '4b709663-e9d0-45c1-bae3-8616296a80af', true, '2026-11-25 21:49:47.471268+00', '2026-11-25 22:55:09.062601+00', NULL, '3a871e11-d8ad-4fcb-97af-24f7f57e98cc'),
	('00000000-0000-0000-0000-000000000000', 113, 'zw2dpel3quu5', '4b709663-e9d0-45c1-bae3-8616296a80af', true, '2026-11-26 11:33:46.891617+00', '2026-11-26 13:17:44.467065+00', 'rcbhollgnllg', '3a871e11-d8ad-4fcb-97af-24f7f57e98cc'),
	('00000000-0000-0000-0000-000000000000', 115, 'vytvyywtos6k', '4b709663-e9d0-45c1-bae3-8616296a80af', true, '2026-11-26 13:17:44.473962+00', '2026-11-26 17:24:18.515867+00', 'zw2dpel3quu5', '3a871e11-d8ad-4fcb-97af-24f7f57e98cc'),
	('00000000-0000-0000-0000-000000000000', 117, 'qpoa4qlycgw3', '4b709663-e9d0-45c1-bae3-8616296a80af', true, '2026-11-26 17:24:18.537402+00', '2026-11-26 19:08:40.473279+00', 'vytvyywtos6k', '3a871e11-d8ad-4fcb-97af-24f7f57e98cc'),
	('00000000-0000-0000-0000-000000000000', 111, 'chj6l2xu5sua', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-11-25 23:22:48.395457+00', '2026-11-26 22:26:22.517111+00', 'x5ppkcpljpct', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 119, 'btwqtq33rf2w', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-11-26 22:26:22.5272+00', '2026-11-27 11:51:55.238849+00', 'chj6l2xu5sua', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 123, 'pbkhq7eo7o4b', '4b709663-e9d0-45c1-bae3-8616296a80af', true, '2026-11-27 12:11:40.523625+00', '2026-11-27 21:35:04.726753+00', 'kfps5d3x4p4h', '3a871e11-d8ad-4fcb-97af-24f7f57e98cc'),
	('00000000-0000-0000-0000-000000000000', 125, 'm7esxczg4tzm', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-11-27 21:50:23.147736+00', '2026-11-27 23:35:51.748953+00', 'wuhppo6hkl4t', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 127, 'e7h2slgvfnnd', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-11-27 23:35:51.759979+00', '2026-11-28 00:48:13.28789+00', 'm7esxczg4tzm', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 121, 'u6y4enkly5li', 'a19656de-5c84-4b48-80f6-aeeb9114d12e', true, '2026-11-27 09:15:01.23215+00', '2026-11-28 08:40:04.320969+00', '5em4rwuwtdy2', '1d2c5ddd-25f9-4481-b872-9c0219b9ee45'),
	('00000000-0000-0000-0000-000000000000', 132, 'pzjmu5btjha3', 'a19656de-5c84-4b48-80f6-aeeb9114d12e', true, '2026-11-28 10:23:50.456619+00', '2026-11-28 11:22:20.28835+00', 'nyfsu5hr45g5', '1d2c5ddd-25f9-4481-b872-9c0219b9ee45'),
	('00000000-0000-0000-0000-000000000000', 134, 'gmgxurwtgmpt', 'a19656de-5c84-4b48-80f6-aeeb9114d12e', true, '2026-11-28 12:20:50.449788+00', '2026-11-28 13:19:20.273134+00', 'icionjrxoxot', '1d2c5ddd-25f9-4481-b872-9c0219b9ee45'),
	('00000000-0000-0000-0000-000000000000', 136, 'rz2oovjcjtcu', 'a19656de-5c84-4b48-80f6-aeeb9114d12e', true, '2026-11-28 13:19:20.278653+00', '2026-11-28 19:47:24.461244+00', 'gmgxurwtgmpt', '1d2c5ddd-25f9-4481-b872-9c0219b9ee45'),
	('00000000-0000-0000-0000-000000000000', 138, 'd362jsybb3ux', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-11-28 17:44:13.163309+00', '2026-11-28 23:01:34.890238+00', '3jpv2ukbbxl6', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 140, 'ivb52f5orqi5', 'babb4181-27dc-471a-a7bb-30bcce4f4ffe', true, '2026-11-28 20:00:35.080827+00', '2026-11-29 00:30:25.40001+00', NULL, '61cbc804-f01c-4417-aa90-06ac26e9d56a'),
	('00000000-0000-0000-0000-000000000000', 142, 'zdavnpizwl6k', 'babb4181-27dc-471a-a7bb-30bcce4f4ffe', false, '2026-11-29 00:30:25.418719+00', '2026-11-29 00:30:25.418719+00', 'ivb52f5orqi5', '61cbc804-f01c-4417-aa90-06ac26e9d56a'),
	('00000000-0000-0000-0000-000000000000', 143, '5izueckvdx2t', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-11-29 00:30:37.329027+00', '2026-11-29 13:49:11.6325+00', 'cjxdd2gcy6qj', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 144, '4szhcxz7p6od', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-11-29 13:49:11.651481+00', '2026-11-29 14:47:29.833648+00', '5izueckvdx2t', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 146, 'tu6y3yorrcc3', 'f98c9cfd-fa3f-421a-8da2-8e3227edee31', false, '2026-11-29 23:08:46.16468+00', '2026-11-29 23:08:46.16468+00', NULL, '88d7c679-d196-4ea3-bc21-dce261d2991d'),
	('00000000-0000-0000-0000-000000000000', 98, 'ia3yi5vyftsr', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-11-25 00:19:12.362432+00', '2026-11-30 10:04:09.969586+00', 'zettoy3x4oio', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 149, 'fhpgdplgfsww', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-11-30 10:04:09.983866+00', '2026-11-30 11:02:10.824964+00', 'ia3yi5vyftsr', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 147, 'spnmhr7t5gas', 'af2027ae-4d01-4d63-80cd-d953d117439f', true, '2026-11-30 01:06:55.704699+00', '2026-11-30 11:26:03.790267+00', NULL, 'e5f6083f-c138-4e8f-9048-b6ead17f9379'),
	('00000000-0000-0000-0000-000000000000', 150, 'kmeph6mfjhfw', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-11-30 11:02:10.841326+00', '2026-11-30 12:00:17.807695+00', 'fhpgdplgfsww', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 145, 'j3b4ihtsmy44', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-11-29 14:47:29.842708+00', '2026-11-30 18:22:43.822381+00', '4szhcxz7p6od', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 157, '2pzzuxs3rgso', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-11-30 18:22:43.83287+00', '2026-11-30 19:21:00.984906+00', 'j3b4ihtsmy44', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 152, 'l4f2bak2mvnx', 'af2027ae-4d01-4d63-80cd-d953d117439f', true, '2026-11-30 11:26:03.795914+00', '2026-11-30 19:29:06.789414+00', 'spnmhr7t5gas', 'e5f6083f-c138-4e8f-9048-b6ead17f9379'),
	('00000000-0000-0000-0000-000000000000', 160, 'kedzv4rqr3dh', 'af2027ae-4d01-4d63-80cd-d953d117439f', false, '2026-11-30 19:29:06.798026+00', '2026-11-30 19:29:06.798026+00', 'l4f2bak2mvnx', 'e5f6083f-c138-4e8f-9048-b6ead17f9379'),
	('00000000-0000-0000-0000-000000000000', 161, '3xvfb6u3y4zs', 'cc98682d-ef4a-495a-a7cd-e84e2dd007d8', false, '2026-11-30 19:55:43.363235+00', '2026-11-30 19:55:43.363235+00', NULL, '270146de-48ae-44bb-a25d-0d06c4699124'),
	('00000000-0000-0000-0000-000000000000', 159, 'ugvqnymlz7mq', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-11-30 19:21:00.988599+00', '2026-11-30 20:19:33.054056+00', '2pzzuxs3rgso', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 162, 'qek37cymzljv', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-11-30 20:19:33.061624+00', '2026-11-30 22:14:30.19666+00', 'ugvqnymlz7mq', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 153, 'eah23nfou4fw', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-11-30 12:00:17.813211+00', '2026-11-30 22:37:06.71367+00', 'kmeph6mfjhfw', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 158, '5zlbjl343inr', '6f5a1830-32bd-46c0-8658-20de2fc55d47', true, '2026-11-30 19:15:06.061593+00', '2026-12-01 01:06:23.717782+00', 'msndmauwb465', '261aee27-1439-4d70-9e9f-1422fc98bed1'),
	('00000000-0000-0000-0000-000000000000', 87, 'osydsgggweq2', '5221037b-9edd-46bd-93ed-a1200ed0ab1e', true, '2026-11-24 09:29:05.697489+00', '2026-11-24 11:37:06.002574+00', 'ugacxxpto5v2', '098d9da6-6fe5-4429-a80e-add2e3210bdc'),
	('00000000-0000-0000-0000-000000000000', 90, 'nycc6yhdbo4a', '5221037b-9edd-46bd-93ed-a1200ed0ab1e', true, '2026-11-24 13:33:35.975765+00', '2026-11-24 15:17:44.50973+00', 'jidokizinmlb', '098d9da6-6fe5-4429-a80e-add2e3210bdc'),
	('00000000-0000-0000-0000-000000000000', 84, '4ejnkmhfl3js', 'ec7e5a75-d26d-4972-997f-0835ff57af62', true, '2026-11-23 22:44:46.558775+00', '2026-11-24 16:22:07.567452+00', 'yw4lxs44ayzb', '9f31bd98-e98c-474f-bb74-99bd58d5ac5c'),
	('00000000-0000-0000-0000-000000000000', 7, 'g63nblwgmf4v', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-11-18 22:27:51.386032+00', '2026-11-25 16:04:32.467858+00', NULL, '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 6, 'zwdrnx4e6fep', 'b32dbfb9-d9d7-4a46-bf94-93b03c17f058', true, '2026-11-18 22:15:42.886028+00', '2026-11-18 23:41:58.755039+00', NULL, 'f1e201a7-5514-4142-bb5f-73fefdd25db6'),
	('00000000-0000-0000-0000-000000000000', 9, 'x5wpkoqb7tlx', 'b32dbfb9-d9d7-4a46-bf94-93b03c17f058', true, '2026-11-18 23:41:58.760714+00', '2026-11-19 12:43:16.945819+00', 'zwdrnx4e6fep', 'f1e201a7-5514-4142-bb5f-73fefdd25db6'),
	('00000000-0000-0000-0000-000000000000', 14, 'fntcrows4ypo', 'da098e84-ccaa-49b6-88dd-49934f4736bc', false, '2026-11-19 14:10:32.583362+00', '2026-11-19 14:10:32.583362+00', NULL, '2425f760-720f-4482-b9fe-de4d423952ef'),
	('00000000-0000-0000-0000-000000000000', 17, 'n6rhc5ws2qrp', '67f35a0b-4a17-4da7-bb39-d1f3cf614aaa', false, '2026-11-19 14:13:36.703738+00', '2026-11-19 14:13:36.703738+00', NULL, 'b0425792-b3aa-4dcd-8bc3-a5974961332d'),
	('00000000-0000-0000-0000-000000000000', 16, '7zbrth4xazur', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-11-19 14:13:36.701642+00', '2026-11-19 15:11:45.912151+00', NULL, 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 18, 'jf577mxtvj5y', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-11-19 15:11:45.923835+00', '2026-11-19 17:12:00.07031+00', '7zbrth4xazur', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 15, 'bqynk6lj3gtl', '22d46f5b-df3a-416c-bc3b-2835046f2d73', true, '2026-11-19 14:10:32.583361+00', '2026-11-19 17:50:26.594398+00', NULL, '7424c1d2-0de3-49da-905f-aede83e5e8e3'),
	('00000000-0000-0000-0000-000000000000', 21, 'ldjpzb3nfljh', '22d46f5b-df3a-416c-bc3b-2835046f2d73', false, '2026-11-19 17:50:26.602976+00', '2026-11-19 17:50:26.602976+00', 'bqynk6lj3gtl', '7424c1d2-0de3-49da-905f-aede83e5e8e3'),
	('00000000-0000-0000-0000-000000000000', 12, '6ykelsqe2lcx', '9308aa62-635c-443a-812a-892cb78453d2', true, '2026-11-19 11:27:22.815834+00', '2026-11-19 17:55:31.607683+00', NULL, '5ffd6c77-1dcb-4063-9ae3-96ad16b87124'),
	('00000000-0000-0000-0000-000000000000', 22, 'ujxc5ebo7l6w', '9308aa62-635c-443a-812a-892cb78453d2', true, '2026-11-19 17:55:31.608596+00', '2026-11-19 18:53:39.850498+00', '6ykelsqe2lcx', '5ffd6c77-1dcb-4063-9ae3-96ad16b87124'),
	('00000000-0000-0000-0000-000000000000', 23, '5tw4rhz3t3mp', '9308aa62-635c-443a-812a-892cb78453d2', true, '2026-11-19 18:53:39.863831+00', '2026-11-19 19:51:40.132622+00', 'ujxc5ebo7l6w', '5ffd6c77-1dcb-4063-9ae3-96ad16b87124'),
	('00000000-0000-0000-0000-000000000000', 13, 'vue7tpyob7au', 'b32dbfb9-d9d7-4a46-bf94-93b03c17f058', true, '2026-11-19 12:43:16.961103+00', '2026-11-19 20:11:56.358172+00', 'x5wpkoqb7tlx', 'f1e201a7-5514-4142-bb5f-73fefdd25db6'),
	('00000000-0000-0000-0000-000000000000', 25, 'vf4zbscoptck', 'b32dbfb9-d9d7-4a46-bf94-93b03c17f058', true, '2026-11-19 20:11:56.368989+00', '2026-11-19 21:16:51.327616+00', 'vue7tpyob7au', 'f1e201a7-5514-4142-bb5f-73fefdd25db6'),
	('00000000-0000-0000-0000-000000000000', 20, 'a6df3eb6rhwp', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-11-19 17:12:00.075072+00', '2026-11-19 22:13:56.843359+00', 'jf577mxtvj5y', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 24, 'vd2riw2a3fkp', '9308aa62-635c-443a-812a-892cb78453d2', true, '2026-11-19 19:51:40.149208+00', '2026-11-19 22:19:13.602457+00', '5tw4rhz3t3mp', '5ffd6c77-1dcb-4063-9ae3-96ad16b87124'),
	('00000000-0000-0000-0000-000000000000', 28, 'u4xdovinl2m6', '9308aa62-635c-443a-812a-892cb78453d2', false, '2026-11-19 22:19:13.60894+00', '2026-11-19 22:19:13.60894+00', 'vd2riw2a3fkp', '5ffd6c77-1dcb-4063-9ae3-96ad16b87124'),
	('00000000-0000-0000-0000-000000000000', 26, 'lxnfsfo33uof', 'b32dbfb9-d9d7-4a46-bf94-93b03c17f058', true, '2026-11-19 21:16:51.342508+00', '2026-11-19 22:34:44.566094+00', 'vf4zbscoptck', 'f1e201a7-5514-4142-bb5f-73fefdd25db6'),
	('00000000-0000-0000-0000-000000000000', 27, 'bzcmf4e5jtkr', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-11-19 22:13:56.852506+00', '2026-11-19 23:15:59.974739+00', 'a6df3eb6rhwp', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 31, '4q35woh2tlmk', 'eed3fc6f-ac03-4bae-95bc-6eb7c9dfbab5', true, '2026-11-19 23:23:34.144986+00', '2026-11-20 00:21:51.201455+00', NULL, 'd649aa55-f09e-467d-a834-d9e7121d8c01'),
	('00000000-0000-0000-0000-000000000000', 30, 'bzywhf44jddq', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-11-19 23:15:59.996233+00', '2026-11-20 00:34:40.179757+00', 'bzcmf4e5jtkr', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 29, 'vezyvk7i22lw', 'b32dbfb9-d9d7-4a46-bf94-93b03c17f058', true, '2026-11-19 22:34:44.575415+00', '2026-11-20 00:45:38.166097+00', 'lxnfsfo33uof', 'f1e201a7-5514-4142-bb5f-73fefdd25db6'),
	('00000000-0000-0000-0000-000000000000', 32, 'dkxnii7bfxq6', 'eed3fc6f-ac03-4bae-95bc-6eb7c9dfbab5', true, '2026-11-20 00:21:51.217554+00', '2026-11-20 08:08:44.787446+00', '4q35woh2tlmk', 'd649aa55-f09e-467d-a834-d9e7121d8c01'),
	('00000000-0000-0000-0000-000000000000', 35, 'vqiyqef62t5u', 'eed3fc6f-ac03-4bae-95bc-6eb7c9dfbab5', false, '2026-11-20 08:08:44.811579+00', '2026-11-20 08:08:44.811579+00', 'dkxnii7bfxq6', 'd649aa55-f09e-467d-a834-d9e7121d8c01'),
	('00000000-0000-0000-0000-000000000000', 34, '4kxxeq6gwyrh', 'b32dbfb9-d9d7-4a46-bf94-93b03c17f058', true, '2026-11-20 00:45:38.173072+00', '2026-11-20 09:04:48.305841+00', 'vezyvk7i22lw', 'f1e201a7-5514-4142-bb5f-73fefdd25db6'),
	('00000000-0000-0000-0000-000000000000', 36, '77wczkjoyag4', 'b32dbfb9-d9d7-4a46-bf94-93b03c17f058', false, '2026-11-20 09:04:48.31958+00', '2026-11-20 09:04:48.31958+00', '4kxxeq6gwyrh', 'f1e201a7-5514-4142-bb5f-73fefdd25db6'),
	('00000000-0000-0000-0000-000000000000', 33, 'hqkdnej5o4m5', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-11-20 00:34:40.186482+00', '2026-11-20 11:21:46.083482+00', 'bzywhf44jddq', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 40, '2bdx3ez3fpbe', 'f3eb9982-9297-4ef0-ad1d-9e018827b6e7', false, '2026-11-20 11:53:03.072139+00', '2026-11-20 11:53:03.072139+00', NULL, 'd66358cc-52df-44df-8975-e771b70a5013'),
	('00000000-0000-0000-0000-000000000000', 39, 'k5gvjrfxblxp', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-11-20 11:21:46.098608+00', '2026-11-20 12:19:51.633738+00', 'hqkdnej5o4m5', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 37, '5ii3knqruxkp', 'ec7e5a75-d26d-4972-997f-0835ff57af62', true, '2026-11-20 09:16:05.515607+00', '2026-11-20 12:32:29.869549+00', NULL, '9f31bd98-e98c-474f-bb74-99bd58d5ac5c'),
	('00000000-0000-0000-0000-000000000000', 42, 'hyhz26zc5rdp', 'ec7e5a75-d26d-4972-997f-0835ff57af62', true, '2026-11-20 12:32:29.879438+00', '2026-11-20 13:31:37.856959+00', '5ii3knqruxkp', '9f31bd98-e98c-474f-bb74-99bd58d5ac5c'),
	('00000000-0000-0000-0000-000000000000', 43, 'ga44us6yp6nd', 'ec7e5a75-d26d-4972-997f-0835ff57af62', true, '2026-11-20 13:31:37.878212+00', '2026-11-20 14:29:56.587608+00', 'hyhz26zc5rdp', '9f31bd98-e98c-474f-bb74-99bd58d5ac5c'),
	('00000000-0000-0000-0000-000000000000', 44, 'okavauj4kswc', '00a3cc2f-280c-49a4-836c-97d91a109bee', true, '2026-11-20 14:20:03.725814+00', '2026-11-20 17:27:30.763642+00', NULL, '0944c2eb-ecee-441e-a491-87359f895121'),
	('00000000-0000-0000-0000-000000000000', 41, 'yu5applnhyur', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-11-20 12:19:51.640452+00', '2026-11-20 22:14:23.248589+00', 'k5gvjrfxblxp', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 45, 'tkylj5c5auni', 'ec7e5a75-d26d-4972-997f-0835ff57af62', true, '2026-11-20 14:29:56.594584+00', '2026-11-20 22:23:25.553851+00', 'ga44us6yp6nd', '9f31bd98-e98c-474f-bb74-99bd58d5ac5c'),
	('00000000-0000-0000-0000-000000000000', 49, 'xdig7lzqjdru', '6f753340-c0de-449d-acc6-edd8fa10c4fa', false, '2026-11-20 22:30:32.413276+00', '2026-11-20 22:30:32.413276+00', NULL, 'f0010466-0282-481c-b478-c4630de2fe42'),
	('00000000-0000-0000-0000-000000000000', 47, 'dpko5vrvwzt3', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-11-20 22:14:23.266566+00', '2026-11-20 23:47:23.299885+00', 'yu5applnhyur', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 51, 'f6mkc2sir7ua', 'f18f06da-65ea-4ca1-ab8b-afe84efdd396', false, '2026-11-21 00:30:15.338956+00', '2026-11-21 00:30:15.338956+00', NULL, '1349ef02-5c49-42db-a7d2-1ff736e6adf7'),
	('00000000-0000-0000-0000-000000000000', 50, 'mptu7dnsvyq6', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-11-20 23:47:23.318352+00', '2026-11-21 12:42:50.610921+00', 'dpko5vrvwzt3', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 53, 'x5ptqntj24sv', '77fed865-b982-4dfe-a098-53b735fffd89', false, '2026-11-21 13:05:38.646435+00', '2026-11-21 13:05:38.646435+00', NULL, 'a6c87f53-a391-42e2-bce3-5ede61b218a4'),
	('00000000-0000-0000-0000-000000000000', 54, 'uvqo5calndwh', 'ac44c261-143a-48ca-a7ad-bd9de9ced4e8', false, '2026-11-21 13:08:40.703196+00', '2026-11-21 13:08:40.703196+00', NULL, 'c45916af-6181-42d9-9874-64cb6ba19fbd'),
	('00000000-0000-0000-0000-000000000000', 55, 'dmt7nxevfozs', '168d2b8e-e783-4542-96f4-981937fb0b7f', false, '2026-11-21 13:09:32.045509+00', '2026-11-21 13:09:32.045509+00', NULL, '45d9e0f0-ad57-4a4a-b295-c0a399abbc30'),
	('00000000-0000-0000-0000-000000000000', 56, 'ouioppxhztsh', 'c0110ad4-f68d-430b-b1c0-42f9aaf51182', false, '2026-11-21 13:09:58.498149+00', '2026-11-21 13:09:58.498149+00', NULL, '40b4aed2-0752-4f77-846f-bdcf5aceaa62'),
	('00000000-0000-0000-0000-000000000000', 57, 'tdhu7idqqe5i', '3e461745-badf-48e7-a780-89c2bdd5e75d', false, '2026-11-21 13:10:26.910444+00', '2026-11-21 13:10:26.910444+00', NULL, 'b46f41e8-e11b-4075-9697-24751cba491f'),
	('00000000-0000-0000-0000-000000000000', 52, 'i6pc7snp2ahj', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-11-21 12:42:50.636426+00', '2026-11-21 15:00:26.717837+00', 'mptu7dnsvyq6', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 48, 'nk6xufdsmquw', 'ec7e5a75-d26d-4972-997f-0835ff57af62', true, '2026-11-20 22:23:25.563737+00', '2026-11-21 23:49:23.208771+00', 'tkylj5c5auni', '9f31bd98-e98c-474f-bb74-99bd58d5ac5c'),
	('00000000-0000-0000-0000-000000000000', 46, 'koy4khnhfl22', '00a3cc2f-280c-49a4-836c-97d91a109bee', true, '2026-11-20 17:27:30.785851+00', '2026-11-22 23:32:04.656831+00', 'okavauj4kswc', '0944c2eb-ecee-441e-a491-87359f895121'),
	('00000000-0000-0000-0000-000000000000', 38, 'dvw2hdwrpkyy', 'a19656de-5c84-4b48-80f6-aeeb9114d12e', true, '2026-11-20 09:20:53.672111+00', '2026-11-22 23:37:39.655089+00', NULL, '1d2c5ddd-25f9-4481-b872-9c0219b9ee45'),
	('00000000-0000-0000-0000-000000000000', 58, 'ressdvmjjnwg', '23bf03bf-83fa-401c-bea4-8b4ca53e2879', false, '2026-11-21 13:10:45.501369+00', '2026-11-21 13:10:45.501369+00', NULL, '3436ee3c-0807-426a-8206-7750801f99f6'),
	('00000000-0000-0000-0000-000000000000', 59, 'm5eg23gpcfdc', 'ca34e91d-96c0-473e-be36-d2d43e345951', false, '2026-11-21 13:11:11.381513+00', '2026-11-21 13:11:11.381513+00', NULL, '7edd30e1-087c-4dcb-86cd-80dbef2e1584'),
	('00000000-0000-0000-0000-000000000000', 82, 'qrjohdmbxlw6', 'ec7e5a75-d26d-4972-997f-0835ff57af62', true, '2026-11-23 18:41:24.504059+00', '2026-11-23 19:39:39.695814+00', 'cudxyidy46ei', '9f31bd98-e98c-474f-bb74-99bd58d5ac5c'),
	('00000000-0000-0000-0000-000000000000', 60, 't76x7gjb4izq', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-11-21 15:00:26.735131+00', '2026-11-21 16:03:36.370019+00', 'i6pc7snp2ahj', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 75, '7wc2tybn7kve', '00a3cc2f-280c-49a4-836c-97d91a109bee', true, '2026-11-22 23:32:04.667333+00', '2026-11-23 23:51:44.403044+00', 'koy4khnhfl22', '0944c2eb-ecee-441e-a491-87359f895121'),
	('00000000-0000-0000-0000-000000000000', 61, 'rqra5m4our6y', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-11-21 16:03:36.394277+00', '2026-11-21 18:37:29.78261+00', 't76x7gjb4izq', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 85, '5ttufzov34wa', '00a3cc2f-280c-49a4-836c-97d91a109bee', false, '2026-11-23 23:51:44.414924+00', '2026-11-23 23:51:44.414924+00', '7wc2tybn7kve', '0944c2eb-ecee-441e-a491-87359f895121'),
	('00000000-0000-0000-0000-000000000000', 62, 'zohhvnun2srr', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-11-21 18:37:29.792922+00', '2026-11-21 19:35:59.583577+00', 'rqra5m4our6y', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 80, 'oz5o3reirv4e', '5221037b-9edd-46bd-93ed-a1200ed0ab1e', true, '2026-11-23 17:46:03.643812+00', '2026-11-23 23:55:00.370343+00', NULL, '098d9da6-6fe5-4429-a80e-add2e3210bdc'),
	('00000000-0000-0000-0000-000000000000', 63, 'msztap7vzoix', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-11-21 19:35:59.59053+00', '2026-11-21 20:50:08.580779+00', 'zohhvnun2srr', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 243, 'qqy7nca72wf4', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-12-08 21:10:57.901518+00', '2026-12-08 22:09:16.121572+00', 'tuptl474ina7', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 88, 'dgjagl7lajbx', '5221037b-9edd-46bd-93ed-a1200ed0ab1e', true, '2026-11-24 11:37:06.022078+00', '2026-11-24 12:35:35.945985+00', 'osydsgggweq2', '098d9da6-6fe5-4429-a80e-add2e3210bdc'),
	('00000000-0000-0000-0000-000000000000', 64, 'u6buqkrmvo76', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-11-21 20:50:08.592531+00', '2026-11-21 23:58:56.843071+00', 'msztap7vzoix', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 91, 'ivyz2akm4por', 'f96b8296-02e9-4199-98a1-04c8906a1969', false, '2026-11-24 14:20:51.084232+00', '2026-11-24 14:20:51.084232+00', NULL, '644c78c7-9941-4286-a84e-3eb4b0dd707b'),
	('00000000-0000-0000-0000-000000000000', 68, 'tajqrcpmcob5', '61c1ec17-f88a-40b9-9bbf-be49f547d30d', false, '2026-11-22 00:39:24.551695+00', '2026-11-22 00:39:24.551695+00', NULL, '4bfbe69a-c3d5-46d5-953d-a94b6cbc0a51'),
	('00000000-0000-0000-0000-000000000000', 67, '4mumr2dsq3m3', '960d37de-660a-472b-a295-4ac1a520017d', true, '2026-11-22 00:21:25.081259+00', '2026-11-22 07:57:04.457302+00', NULL, '58b91ba4-10f2-48b7-a02c-7937bbc0b3c3'),
	('00000000-0000-0000-0000-000000000000', 69, 'lxoon6qym33y', '960d37de-660a-472b-a295-4ac1a520017d', false, '2026-11-22 07:57:04.47075+00', '2026-11-22 07:57:04.47075+00', '4mumr2dsq3m3', '58b91ba4-10f2-48b7-a02c-7937bbc0b3c3'),
	('00000000-0000-0000-0000-000000000000', 66, 'fb7aqahibh6y', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-11-21 23:58:56.849459+00', '2026-11-22 15:32:26.989622+00', 'u6buqkrmvo76', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 93, 'hnriwukefdpq', 'ec7e5a75-d26d-4972-997f-0835ff57af62', true, '2026-11-24 16:22:07.585168+00', '2026-11-24 17:40:19.810529+00', '4ejnkmhfl3js', '9f31bd98-e98c-474f-bb74-99bd58d5ac5c'),
	('00000000-0000-0000-0000-000000000000', 65, 'j44dolzq7bbh', 'ec7e5a75-d26d-4972-997f-0835ff57af62', true, '2026-11-21 23:49:23.221446+00', '2026-11-22 19:33:14.956158+00', 'nk6xufdsmquw', '9f31bd98-e98c-474f-bb74-99bd58d5ac5c'),
	('00000000-0000-0000-0000-000000000000', 70, '6q2srak2syd3', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-11-22 15:32:27.013965+00', '2026-11-22 19:43:25.689122+00', 'fb7aqahibh6y', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 71, 'wbmaqiuopoiq', 'ec7e5a75-d26d-4972-997f-0835ff57af62', true, '2026-11-22 19:33:14.976351+00', '2026-11-22 22:34:23.945612+00', 'j44dolzq7bbh', '9f31bd98-e98c-474f-bb74-99bd58d5ac5c'),
	('00000000-0000-0000-0000-000000000000', 72, 'zettoy3x4oio', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-11-22 19:43:25.698343+00', '2026-11-25 00:19:12.352353+00', '6q2srak2syd3', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 76, 'zzxuc6g4h5iy', '4b311a5c-6acb-4d30-972d-80dcfddfac4e', false, '2026-11-22 23:36:43.691406+00', '2026-11-22 23:36:43.691406+00', NULL, '58c56e34-3188-4534-8da9-bd17c0b35c8a'),
	('00000000-0000-0000-0000-000000000000', 74, 'k2tfyszuqxu2', 'ec7e5a75-d26d-4972-997f-0835ff57af62', true, '2026-11-22 22:34:23.960443+00', '2026-11-22 23:41:46.612983+00', 'wbmaqiuopoiq', '9f31bd98-e98c-474f-bb74-99bd58d5ac5c'),
	('00000000-0000-0000-0000-000000000000', 97, 'pq64tyo2sql6', 'ec7e5a75-d26d-4972-997f-0835ff57af62', true, '2026-11-24 23:00:44.35496+00', '2026-11-25 11:29:55.324558+00', '2zin2owkbiqj', '9f31bd98-e98c-474f-bb74-99bd58d5ac5c'),
	('00000000-0000-0000-0000-000000000000', 73, 'tygvyh27pnrw', '6f5a1830-32bd-46c0-8658-20de2fc55d47', true, '2026-11-22 22:10:59.386015+00', '2026-11-23 01:06:39.129734+00', NULL, '261aee27-1439-4d70-9e9f-1422fc98bed1'),
	('00000000-0000-0000-0000-000000000000', 99, 'hpcpfxrj3mj3', 'ec7e5a75-d26d-4972-997f-0835ff57af62', false, '2026-11-25 11:29:55.348573+00', '2026-11-25 11:29:55.348573+00', 'pq64tyo2sql6', '9f31bd98-e98c-474f-bb74-99bd58d5ac5c'),
	('00000000-0000-0000-0000-000000000000', 79, 'gmnbofhtiw7a', '6f5a1830-32bd-46c0-8658-20de2fc55d47', true, '2026-11-23 01:06:39.147716+00', '2026-11-23 17:53:26.178777+00', 'tygvyh27pnrw', '261aee27-1439-4d70-9e9f-1422fc98bed1'),
	('00000000-0000-0000-0000-000000000000', 78, 'cudxyidy46ei', 'ec7e5a75-d26d-4972-997f-0835ff57af62', true, '2026-11-22 23:41:46.617877+00', '2026-11-23 18:41:24.490745+00', 'k2tfyszuqxu2', '9f31bd98-e98c-474f-bb74-99bd58d5ac5c'),
	('00000000-0000-0000-0000-000000000000', 95, 'bl2t2nytc5zs', '5221037b-9edd-46bd-93ed-a1200ed0ab1e', true, '2026-11-24 17:55:13.265768+00', '2026-11-25 14:55:58.555143+00', 'ruef7uhpy2o5', '098d9da6-6fe5-4429-a80e-add2e3210bdc'),
	('00000000-0000-0000-0000-000000000000', 104, 'xrvt4d55rsru', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-11-25 16:04:32.482642+00', '2026-11-25 21:21:39.094506+00', 'g63nblwgmf4v', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 108, 'x5ppkcpljpct', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-11-25 22:23:28.845584+00', '2026-11-25 23:22:48.387751+00', 'bwsbqlx4vxmz', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 110, 'yil5m7uj7qld', '4b709663-e9d0-45c1-bae3-8616296a80af', true, '2026-11-25 22:55:09.069967+00', '2026-11-26 09:25:07.898256+00', 'guftn64w22af', '3a871e11-d8ad-4fcb-97af-24f7f57e98cc'),
	('00000000-0000-0000-0000-000000000000', 112, 'rcbhollgnllg', '4b709663-e9d0-45c1-bae3-8616296a80af', true, '2026-11-26 09:25:07.91491+00', '2026-11-26 11:33:46.876617+00', 'yil5m7uj7qld', '3a871e11-d8ad-4fcb-97af-24f7f57e98cc'),
	('00000000-0000-0000-0000-000000000000', 77, 'rucw4lhttslq', 'a19656de-5c84-4b48-80f6-aeeb9114d12e', true, '2026-11-22 23:37:39.655771+00', '2026-11-26 12:57:36.276701+00', 'dvw2hdwrpkyy', '1d2c5ddd-25f9-4481-b872-9c0219b9ee45'),
	('00000000-0000-0000-0000-000000000000', 114, 'z7cye44u6uas', 'a19656de-5c84-4b48-80f6-aeeb9114d12e', true, '2026-11-26 12:57:36.285209+00', '2026-11-26 13:55:41.187084+00', 'rucw4lhttslq', '1d2c5ddd-25f9-4481-b872-9c0219b9ee45'),
	('00000000-0000-0000-0000-000000000000', 116, 'rghjhh2ylgcv', 'a19656de-5c84-4b48-80f6-aeeb9114d12e', true, '2026-11-26 13:55:41.193686+00', '2026-11-26 23:30:05.226225+00', 'z7cye44u6uas', '1d2c5ddd-25f9-4481-b872-9c0219b9ee45'),
	('00000000-0000-0000-0000-000000000000', 120, '5em4rwuwtdy2', 'a19656de-5c84-4b48-80f6-aeeb9114d12e', true, '2026-11-26 23:30:05.234765+00', '2026-11-27 09:15:01.214942+00', 'rghjhh2ylgcv', '1d2c5ddd-25f9-4481-b872-9c0219b9ee45'),
	('00000000-0000-0000-0000-000000000000', 118, 'kfps5d3x4p4h', '4b709663-e9d0-45c1-bae3-8616296a80af', true, '2026-11-26 19:08:40.483531+00', '2026-11-27 12:11:40.514708+00', 'qpoa4qlycgw3', '3a871e11-d8ad-4fcb-97af-24f7f57e98cc'),
	('00000000-0000-0000-0000-000000000000', 124, 'fkxd4hsjsvwf', '4b709663-e9d0-45c1-bae3-8616296a80af', false, '2026-11-27 21:35:04.740775+00', '2026-11-27 21:35:04.740775+00', 'pbkhq7eo7o4b', '3a871e11-d8ad-4fcb-97af-24f7f57e98cc'),
	('00000000-0000-0000-0000-000000000000', 122, 'wuhppo6hkl4t', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-11-27 11:51:55.254973+00', '2026-11-27 21:50:23.135697+00', 'btwqtq33rf2w', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 126, 'twwxyxrvg4xc', '86dc7295-f341-4731-a22c-8023d13e851d', false, '2026-11-27 22:41:50.16506+00', '2026-11-27 22:41:50.16506+00', NULL, '0eebcad3-9f44-4347-b109-9f976a68f860'),
	('00000000-0000-0000-0000-000000000000', 128, '27ucn76nuiqd', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-11-28 00:48:13.295351+00', '2026-11-28 08:39:34.863102+00', 'e7h2slgvfnnd', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 131, 'nyfsu5hr45g5', 'a19656de-5c84-4b48-80f6-aeeb9114d12e', true, '2026-11-28 08:40:04.321699+00', '2026-11-28 10:23:50.442636+00', 'u6y4enkly5li', '1d2c5ddd-25f9-4481-b872-9c0219b9ee45'),
	('00000000-0000-0000-0000-000000000000', 133, 'icionjrxoxot', 'a19656de-5c84-4b48-80f6-aeeb9114d12e', true, '2026-11-28 11:22:20.294727+00', '2026-11-28 12:20:50.440426+00', 'pzjmu5btjha3', '1d2c5ddd-25f9-4481-b872-9c0219b9ee45'),
	('00000000-0000-0000-0000-000000000000', 130, 'w4b2fdknm77a', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-11-28 08:39:34.881061+00', '2026-11-28 12:57:33.413351+00', '27ucn76nuiqd', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 135, 'awivpttfie7w', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-11-28 12:57:33.421624+00', '2026-11-28 15:23:26.269022+00', 'w4b2fdknm77a', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 137, '3jpv2ukbbxl6', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-11-28 15:23:26.280755+00', '2026-11-28 17:44:13.147269+00', 'awivpttfie7w', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 141, 'cjxdd2gcy6qj', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-11-28 23:01:34.910079+00', '2026-11-29 00:30:37.328371+00', 'd362jsybb3ux', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 81, 'msndmauwb465', '6f5a1830-32bd-46c0-8658-20de2fc55d47', true, '2026-11-23 17:53:26.18541+00', '2026-11-30 19:15:06.053644+00', 'gmnbofhtiw7a', '261aee27-1439-4d70-9e9f-1422fc98bed1'),
	('00000000-0000-0000-0000-000000000000', 212, 'mi4zjs7tznc4', '6f5a1830-32bd-46c0-8658-20de2fc55d47', true, '2026-12-06 17:51:25.544308+00', '2026-12-09 20:58:24.648946+00', 'shffoaotcg43', '261aee27-1439-4d70-9e9f-1422fc98bed1'),
	('00000000-0000-0000-0000-000000000000', 171, '2uxo5ructbm3', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-12-01 11:35:12.050253+00', '2026-12-01 13:41:27.273786+00', 'wcjtcasaxoan', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 172, 'way3yhqcedgz', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-12-01 13:41:27.295431+00', '2026-12-01 14:54:06.518833+00', '2uxo5ructbm3', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 173, 'yf5fqg2pe3c2', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-12-01 14:54:06.530589+00', '2026-12-01 19:11:25.902312+00', 'way3yhqcedgz', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 175, 'tjvto22uxx5f', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-12-01 19:11:25.910156+00', '2026-12-01 22:09:06.171985+00', 'yf5fqg2pe3c2', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 169, 'w4ymlfcb246g', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-12-01 10:23:29.317315+00', '2026-12-02 20:20:50.312143+00', 'rtxwx3df2ja7', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 168, 'uyfltvm6eabn', '6f5a1830-32bd-46c0-8658-20de2fc55d47', true, '2026-12-01 01:06:23.725409+00', '2026-12-02 23:05:25.774691+00', '5zlbjl343inr', '261aee27-1439-4d70-9e9f-1422fc98bed1'),
	('00000000-0000-0000-0000-000000000000', 181, '7jkxgf7dsspt', '6f5a1830-32bd-46c0-8658-20de2fc55d47', true, '2026-12-02 23:05:25.785893+00', '2026-12-03 00:25:19.379401+00', 'uyfltvm6eabn', '261aee27-1439-4d70-9e9f-1422fc98bed1'),
	('00000000-0000-0000-0000-000000000000', 179, 'wyb5dasx4lxk', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-12-02 20:20:50.331904+00', '2026-12-03 12:57:52.700163+00', 'w4ymlfcb246g', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 187, 'rgapfa3j5qym', '7b5ee96f-0b69-49c3-8c6f-4d5ebd3088a7', true, '2026-12-03 16:16:49.582785+00', '2026-12-03 19:14:41.076652+00', NULL, 'd3976b8f-4fb1-40ee-994b-6c18273dc546'),
	('00000000-0000-0000-0000-000000000000', 189, '3yiok7aubqdx', '7b5ee96f-0b69-49c3-8c6f-4d5ebd3088a7', true, '2026-12-03 19:14:41.088377+00', '2026-12-03 20:16:40.365241+00', 'rgapfa3j5qym', 'd3976b8f-4fb1-40ee-994b-6c18273dc546'),
	('00000000-0000-0000-0000-000000000000', 190, 'zlfy3zppyfil', '7b5ee96f-0b69-49c3-8c6f-4d5ebd3088a7', true, '2026-12-03 20:16:40.373643+00', '2026-12-03 21:37:25.653481+00', '3yiok7aubqdx', 'd3976b8f-4fb1-40ee-994b-6c18273dc546'),
	('00000000-0000-0000-0000-000000000000', 184, '27fjgt4xcb7c', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-12-03 12:57:52.715511+00', '2026-12-03 22:14:52.425478+00', 'wyb5dasx4lxk', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 167, 'zuavyfw26uox', '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', true, '2026-12-01 00:26:01.604149+00', '2026-12-03 22:26:17.534656+00', NULL, 'a2ee2cb8-25ea-4232-8855-1976161509cc'),
	('00000000-0000-0000-0000-000000000000', 192, 'ypux6i77wtrg', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-12-03 22:14:52.432037+00', '2026-12-03 23:26:43.773146+00', '27fjgt4xcb7c', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 191, '32yrjhuwrdfk', '7b5ee96f-0b69-49c3-8c6f-4d5ebd3088a7', true, '2026-12-03 21:37:25.662861+00', '2026-12-03 23:26:48.585034+00', 'zlfy3zppyfil', 'd3976b8f-4fb1-40ee-994b-6c18273dc546'),
	('00000000-0000-0000-0000-000000000000', 195, 'mrvgx76jdef5', '7b5ee96f-0b69-49c3-8c6f-4d5ebd3088a7', false, '2026-12-03 23:26:48.585659+00', '2026-12-03 23:26:48.585659+00', '32yrjhuwrdfk', 'd3976b8f-4fb1-40ee-994b-6c18273dc546'),
	('00000000-0000-0000-0000-000000000000', 193, 'iuze62lo3ap7', '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', true, '2026-12-03 22:26:17.542691+00', '2026-12-04 00:34:47.548744+00', 'zuavyfw26uox', 'a2ee2cb8-25ea-4232-8855-1976161509cc'),
	('00000000-0000-0000-0000-000000000000', 196, 'tgrpdal732kk', '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', false, '2026-12-04 00:34:47.563157+00', '2026-12-04 00:34:47.563157+00', 'iuze62lo3ap7', 'a2ee2cb8-25ea-4232-8855-1976161509cc'),
	('00000000-0000-0000-0000-000000000000', 194, 'n3dr24zue2tt', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-12-03 23:26:43.787558+00', '2026-12-04 10:23:33.521598+00', 'ypux6i77wtrg', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 197, 'jn5gao6jsdb5', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-12-04 10:23:33.540192+00', '2026-12-04 11:21:34.561982+00', 'n3dr24zue2tt', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 198, 'bv4abn2f2d4k', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-12-04 11:21:34.574888+00', '2026-12-04 12:57:50.326054+00', 'jn5gao6jsdb5', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 199, 'bqd5scz36jth', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-12-04 12:57:50.339617+00', '2026-12-04 14:12:49.382677+00', 'bv4abn2f2d4k', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 200, 'd7i65brryntj', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-12-04 14:12:49.39199+00', '2026-12-04 15:40:13.767288+00', 'bqd5scz36jth', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 201, 'wdgv5dpwkowd', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-12-04 15:40:13.77665+00', '2026-12-04 17:50:09.82403+00', 'd7i65brryntj', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 202, 'w6f7jq2umrac', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-12-04 17:50:09.837966+00', '2026-12-04 20:46:02.227412+00', 'wdgv5dpwkowd', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 203, 'obpv3vjqgg7g', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-12-04 20:46:02.240991+00', '2026-12-05 14:40:32.893167+00', 'w6f7jq2umrac', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 176, '6fwkkohocoyq', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-12-01 22:09:06.184675+00', '2026-12-05 15:34:38.083175+00', 'tjvto22uxx5f', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 205, 'fehprfkwelve', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-12-05 14:40:32.905489+00', '2026-12-05 15:38:46.717052+00', 'obpv3vjqgg7g', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 206, 'y4cz34ev7jhi', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-12-05 15:34:38.094721+00', '2026-12-05 17:20:42.321203+00', '6fwkkohocoyq', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 207, 'g6cbcslnc5k2', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-12-05 15:38:46.720463+00', '2026-12-05 23:57:07.941314+00', 'fehprfkwelve', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 183, 'shffoaotcg43', '6f5a1830-32bd-46c0-8658-20de2fc55d47', true, '2026-12-03 00:25:19.392187+00', '2026-12-06 17:51:25.519421+00', '7jkxgf7dsspt', '261aee27-1439-4d70-9e9f-1422fc98bed1'),
	('00000000-0000-0000-0000-000000000000', 209, 'z4wrgv4wpaht', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-12-05 23:57:07.956579+00', '2026-12-06 21:57:32.810766+00', 'g6cbcslnc5k2', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 213, 'kuqldmo6d2in', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-12-06 21:57:32.829235+00', '2026-12-06 22:55:39.700419+00', 'z4wrgv4wpaht', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 208, 'bzplcctozglb', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-12-05 17:20:42.335362+00', '2026-12-07 09:28:34.406425+00', 'y4cz34ev7jhi', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 211, 'fs4hgxndyoe4', 'bea11262-4dc6-42fa-bb8e-106c8443e36b', true, '2026-12-06 00:11:43.164457+00', '2026-12-07 10:50:32.961794+00', NULL, '8d3fbba6-3734-4132-9533-f0594bb6be4e'),
	('00000000-0000-0000-0000-000000000000', 216, 'qx6a2g5dfe34', 'bea11262-4dc6-42fa-bb8e-106c8443e36b', false, '2026-12-07 10:50:32.970778+00', '2026-12-07 10:50:32.970778+00', 'fs4hgxndyoe4', '8d3fbba6-3734-4132-9533-f0594bb6be4e'),
	('00000000-0000-0000-0000-000000000000', 215, 'm7ralpexqgl6', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-12-07 09:28:34.426563+00', '2026-12-07 12:12:41.43755+00', 'bzplcctozglb', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 217, 'bhuyg3owhvdb', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-12-07 12:12:41.447782+00', '2026-12-07 13:10:54.536642+00', 'm7ralpexqgl6', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 218, 'edw7ccebbrur', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-12-07 13:10:54.548088+00', '2026-12-07 14:30:50.982375+00', 'bhuyg3owhvdb', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 219, 'plght4wkwmy6', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-12-07 14:30:50.990793+00', '2026-12-07 17:03:43.41045+00', 'edw7ccebbrur', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 220, 'llobo237fdhj', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-12-07 17:03:43.421588+00', '2026-12-07 18:01:47.666986+00', 'plght4wkwmy6', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 223, 'czrsiqlswyjx', '3ad29eb0-8670-46fd-bca4-a1dbe840212d', false, '2026-12-07 18:52:09.450901+00', '2026-12-07 18:52:09.450901+00', NULL, 'ab4c4d47-3e22-4596-aabb-0c5536f7a4a5'),
	('00000000-0000-0000-0000-000000000000', 222, 'dnhhn5l6g4fj', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-12-07 18:01:47.672726+00', '2026-12-07 19:00:03.191923+00', 'llobo237fdhj', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 214, 'w2julklg43ud', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-12-06 22:55:39.709143+00', '2026-12-07 20:25:22.361111+00', 'kuqldmo6d2in', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 221, 'a2gzp7yvrxmg', 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', true, '2026-12-07 17:14:58.165881+00', '2026-12-07 20:56:30.551247+00', NULL, 'b8f361db-481e-436e-a023-f2a5de834057'),
	('00000000-0000-0000-0000-000000000000', 225, 'r7q4b2ne24dh', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-12-07 20:25:22.380573+00', '2026-12-07 22:04:39.937137+00', 'w2julklg43ud', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 227, 'xvrpqlt3ndv5', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-12-07 22:04:39.948533+00', '2026-12-08 00:04:25.309675+00', 'r7q4b2ne24dh', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 224, 'r3chvb6hv75d', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-12-07 19:00:03.201132+00', '2026-12-08 15:58:39.742916+00', 'dnhhn5l6g4fj', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 226, 'eau7okmuamvx', 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', true, '2026-12-07 20:56:30.557644+00', '2026-12-07 22:08:55.539866+00', 'a2gzp7yvrxmg', 'b8f361db-481e-436e-a023-f2a5de834057'),
	('00000000-0000-0000-0000-000000000000', 239, 'legbpxbz7ycb', 'd5f9cadc-91dc-4370-8216-85967481a7a5', true, '2026-12-08 18:29:02.707887+00', '2026-12-08 21:00:10.923798+00', NULL, '181a7bf3-ce2c-4e8e-822f-555952f45b7f'),
	('00000000-0000-0000-0000-000000000000', 240, 'tuptl474ina7', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-12-08 20:08:57.396733+00', '2026-12-08 21:10:57.892629+00', 'gcyppx667vjt', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 228, 'uqrndefms6dn', 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', true, '2026-12-07 22:08:55.547193+00', '2026-12-08 00:19:08.282802+00', 'eau7okmuamvx', 'b8f361db-481e-436e-a023-f2a5de834057'),
	('00000000-0000-0000-0000-000000000000', 241, '5vsccn24sywi', 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', true, '2026-12-08 20:44:14.737613+00', '2026-12-08 22:09:53.088726+00', 'omi3qo5jjtcu', 'b8f361db-481e-436e-a023-f2a5de834057'),
	('00000000-0000-0000-0000-000000000000', 229, 'jgjiw4fzpkeu', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-12-08 00:04:25.324363+00', '2026-12-08 13:40:46.200658+00', 'xvrpqlt3ndv5', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 230, 'acgwyecmk25s', 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', true, '2026-12-08 00:19:08.289204+00', '2026-12-08 14:36:34.585628+00', 'uqrndefms6dn', 'b8f361db-481e-436e-a023-f2a5de834057'),
	('00000000-0000-0000-0000-000000000000', 244, '22wrgmiszphf', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-12-08 22:09:16.132815+00', '2026-12-08 23:11:49.004586+00', 'qqy7nca72wf4', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 231, 'moaepxtsuskw', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-12-08 13:40:46.217527+00', '2026-12-08 14:39:05.45644+00', 'jgjiw4fzpkeu', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 232, '555oqklnjyqd', 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', true, '2026-12-08 14:36:34.595023+00', '2026-12-08 15:36:13.086238+00', 'acgwyecmk25s', 'b8f361db-481e-436e-a023-f2a5de834057'),
	('00000000-0000-0000-0000-000000000000', 247, '44yfz6tsnsvp', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-12-08 23:11:49.014663+00', '2026-12-09 10:31:39.032063+00', '22wrgmiszphf', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 235, 'l532w566rmwx', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-12-08 15:58:39.753058+00', '2026-12-08 16:57:56.434619+00', 'r3chvb6hv75d', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 249, 'cknwbdvbmlwc', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-12-09 11:30:09.636118+00', '2026-12-09 12:28:39.907751+00', 'g55otct2dte3', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 236, 'dgwo4lyesgg7', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-12-08 16:57:56.445111+00', '2026-12-08 17:56:02.582294+00', 'l532w566rmwx', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 238, 'q63w4sd6tul7', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-12-08 18:24:56.925283+00', '2026-12-09 12:41:32.180681+00', 'uhgv6ur34xi4', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 233, 'uhgv6ur34xi4', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-12-08 14:39:05.463417+00', '2026-12-08 18:24:56.92102+00', 'moaepxtsuskw', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 237, 'gcyppx667vjt', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-12-08 17:56:02.587469+00', '2026-12-08 20:08:57.384926+00', 'dgwo4lyesgg7', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 234, 'omi3qo5jjtcu', 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', true, '2026-12-08 15:36:13.097569+00', '2026-12-08 20:44:14.725204+00', '555oqklnjyqd', 'b8f361db-481e-436e-a023-f2a5de834057'),
	('00000000-0000-0000-0000-000000000000', 255, '7s6mqbvoxws4', '61e340cd-fbd6-4b92-94b5-65306d50d582', false, '2026-12-09 21:07:22.838055+00', '2026-12-09 21:07:22.838055+00', NULL, '8e4fab54-0b0d-4172-bc0d-781e7e5017c6'),
	('00000000-0000-0000-0000-000000000000', 253, '3w2kcaapa6kq', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-12-09 20:27:23.420163+00', '2026-12-09 22:33:25.790835+00', 'mah33ko56w7s', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 251, 'k5l7zhf6povr', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-12-09 12:41:32.189931+00', '2026-12-10 09:26:05.312593+00', 'q63w4sd6tul7', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 139, 'iihhbt6op2hd', 'a19656de-5c84-4b48-80f6-aeeb9114d12e', true, '2026-11-28 19:47:24.476413+00', '2026-12-10 12:20:18.832151+00', 'rz2oovjcjtcu', '1d2c5ddd-25f9-4481-b872-9c0219b9ee45'),
	('00000000-0000-0000-0000-000000000000', 256, '6ek7fdc3ygaz', '34f9789e-3ec4-47c3-b292-4aff61090290', true, '2026-12-09 21:23:47.188014+00', '2026-12-10 13:25:09.691419+00', NULL, '0b75281f-95d7-4fbf-9796-125b1f138adb'),
	('00000000-0000-0000-0000-000000000000', 260, 'htwlytolfilz', '34f9789e-3ec4-47c3-b292-4aff61090290', false, '2026-12-10 13:25:09.706711+00', '2026-12-10 13:25:09.706711+00', '6ek7fdc3ygaz', '0b75281f-95d7-4fbf-9796-125b1f138adb'),
	('00000000-0000-0000-0000-000000000000', 245, 'v3xtiv6cqskk', 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', true, '2026-12-08 22:09:53.0891+00', '2026-12-10 13:39:17.64306+00', '5vsccn24sywi', 'b8f361db-481e-436e-a023-f2a5de834057'),
	('00000000-0000-0000-0000-000000000000', 259, 'e3jk2eetz5pg', 'a19656de-5c84-4b48-80f6-aeeb9114d12e', true, '2026-12-10 12:20:18.849148+00', '2026-12-10 15:27:42.223406+00', 'iihhbt6op2hd', '1d2c5ddd-25f9-4481-b872-9c0219b9ee45'),
	('00000000-0000-0000-0000-000000000000', 258, 'wnjo32gelfeh', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-12-10 09:26:05.324285+00', '2026-12-10 15:34:40.410971+00', 'k5l7zhf6povr', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 264, 'drjpn75in6xk', '6f5a1830-32bd-46c0-8658-20de2fc55d47', false, '2026-12-10 17:23:05.479858+00', '2026-12-10 17:23:05.479858+00', 'nsplf73xv5dy', '261aee27-1439-4d70-9e9f-1422fc98bed1'),
	('00000000-0000-0000-0000-000000000000', 262, 'a7wrg3v775yk', 'a19656de-5c84-4b48-80f6-aeeb9114d12e', true, '2026-12-10 15:27:42.237457+00', '2026-12-10 17:43:17.800823+00', 'e3jk2eetz5pg', '1d2c5ddd-25f9-4481-b872-9c0219b9ee45'),
	('00000000-0000-0000-0000-000000000000', 263, 'z5oy6ar75u4h', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-12-10 15:34:40.418892+00', '2026-12-10 18:49:04.985262+00', 'wnjo32gelfeh', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 265, 'wll6yuxzlfl4', 'a19656de-5c84-4b48-80f6-aeeb9114d12e', true, '2026-12-10 17:43:17.810171+00', '2026-12-10 19:50:02.874643+00', 'a7wrg3v775yk', '1d2c5ddd-25f9-4481-b872-9c0219b9ee45'),
	('00000000-0000-0000-0000-000000000000', 267, '22kks2vulycp', 'a19656de-5c84-4b48-80f6-aeeb9114d12e', false, '2026-12-10 19:50:02.891135+00', '2026-12-10 19:50:02.891135+00', 'wll6yuxzlfl4', '1d2c5ddd-25f9-4481-b872-9c0219b9ee45'),
	('00000000-0000-0000-0000-000000000000', 266, 'ugnhu4try7wu', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-12-10 18:49:04.99622+00', '2026-12-10 21:45:33.145432+00', 'z5oy6ar75u4h', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 270, 'ydjzqomtb4zz', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-12-10 21:45:33.156044+00', '2026-12-10 22:43:47.036835+00', 'ugnhu4try7wu', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 257, 'g7flmfjuvxhr', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-12-09 22:33:25.806551+00', '2026-12-10 23:33:58.522029+00', '3w2kcaapa6kq', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 271, 'pvgrvfuchlvh', '3969c26f-78de-4aa8-90c1-e143652195a5', true, '2026-12-10 22:43:47.052832+00', '2026-12-11 00:12:02.431129+00', 'ydjzqomtb4zz', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 273, '67ncmpbvze3f', '3969c26f-78de-4aa8-90c1-e143652195a5', false, '2026-12-11 00:12:02.443058+00', '2026-12-11 00:12:02.443058+00', 'pvgrvfuchlvh', '3eb52c5c-a8ae-46f9-bdbb-a13e44b7d5a7'),
	('00000000-0000-0000-0000-000000000000', 269, '6dgzdehakdfr', 'f195b210-1481-41ec-9372-defb061d973e', true, '2026-12-10 20:24:04.368093+00', '2026-12-11 14:59:05.369618+00', NULL, 'c63d0fd3-3c24-4564-8781-f73f0ed8c8bb'),
	('00000000-0000-0000-0000-000000000000', 274, 'wslwuzj7eu3z', 'f195b210-1481-41ec-9372-defb061d973e', false, '2026-12-11 14:59:05.384921+00', '2026-12-11 14:59:05.384921+00', '6dgzdehakdfr', 'c63d0fd3-3c24-4564-8781-f73f0ed8c8bb'),
	('00000000-0000-0000-0000-000000000000', 261, 'imhccj45wcwp', 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', true, '2026-12-10 13:39:17.650194+00', '2026-12-11 15:07:45.517525+00', 'v3xtiv6cqskk', 'b8f361db-481e-436e-a023-f2a5de834057'),
	('00000000-0000-0000-0000-000000000000', 272, 'y2nwop4wspr3', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-12-10 23:33:58.534777+00', '2026-12-11 16:16:10.793437+00', 'g7flmfjuvxhr', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 268, 'tin5ldq5emba', '3d118a01-f429-4e2d-99c4-bf667ff366a8', true, '2026-12-10 20:04:52.38187+00', '2026-12-11 16:28:14.848514+00', NULL, 'c07d6936-58c7-4559-b7f3-e357e909314a'),
	('00000000-0000-0000-0000-000000000000', 278, '6k4gr6edvqsj', '3d118a01-f429-4e2d-99c4-bf667ff366a8', false, '2026-12-11 16:28:14.854141+00', '2026-12-11 16:28:14.854141+00', 'tin5ldq5emba', 'c07d6936-58c7-4559-b7f3-e357e909314a'),
	('00000000-0000-0000-0000-000000000000', 279, 'r6ik4fu7pjbc', 'd3af8388-baaf-4e51-95bf-231486b640dc', false, '2026-12-11 16:49:13.25967+00', '2026-12-11 16:49:13.25967+00', NULL, '26f4cc39-bf15-4ccc-b858-cc4207b3a9b0'),
	('00000000-0000-0000-0000-000000000000', 276, '524nbwzhyhib', '6e4bd0d1-d78e-4331-a2b8-f22e7ca2ea20', true, '2026-12-11 16:08:45.403245+00', '2026-12-11 17:06:50.5569+00', NULL, '01aff504-4964-40e0-9df1-8e3f8f0f85f8'),
	('00000000-0000-0000-0000-000000000000', 280, 'ang5sikmj2jg', '6e4bd0d1-d78e-4331-a2b8-f22e7ca2ea20', false, '2026-12-11 17:06:50.571242+00', '2026-12-11 17:06:50.571242+00', '524nbwzhyhib', '01aff504-4964-40e0-9df1-8e3f8f0f85f8'),
	('00000000-0000-0000-0000-000000000000', 275, 'uiffng6niive', 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', true, '2026-12-11 15:07:45.525856+00', '2026-12-11 17:07:26.855578+00', 'imhccj45wcwp', 'b8f361db-481e-436e-a023-f2a5de834057'),
	('00000000-0000-0000-0000-000000000000', 281, 'gjrnwterzdbq', 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', false, '2026-12-11 17:07:26.856395+00', '2026-12-11 17:07:26.856395+00', 'uiffng6niive', 'b8f361db-481e-436e-a023-f2a5de834057'),
	('00000000-0000-0000-0000-000000000000', 277, 'mbe2ndumnfks', '070e0f1e-19f5-4668-a663-f4e6a3829c40', true, '2026-12-11 16:16:10.800214+00', '2026-12-11 18:28:35.863817+00', 'y2nwop4wspr3', 'b1f81c91-8b7b-468a-9562-7fb342029bb3'),
	('00000000-0000-0000-0000-000000000000', 282, 'pct34nkaysma', '070e0f1e-19f5-4668-a663-f4e6a3829c40', false, '2026-12-11 18:28:35.877902+00', '2026-12-11 18:28:35.877902+00', 'mbe2ndumnfks', 'b1f81c91-8b7b-468a-9562-7fb342029bb3');


--
-- Data for Name: sso_providers; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: saml_providers; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: saml_relay_states; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: scim_tokens; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: scim_users; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: sso_domains; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: webauthn_challenges; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: webauthn_credentials; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: Audio; Type: TABLE DATA; Schema: public; Owner: postgres
--



--
-- Data for Name: achievements; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO "public"."achievements" ("id", "title", "description", "icon", "xp_reward", "sort_order", "is_active", "created_at") VALUES
	('10000_steps', '"10000 Steps"', '"10000 steps in phase"', '🏆', 10, 1, true, '2026-12-09 18:25:19.163085+00'),
	('First_step', '"First Step"', '"When user starts the step counter"', '🏆', 0, 0, true, '2026-12-09 18:25:19.163085+00'),
	('phase_1', '"Old Town"', '"Phase 1"', '🏆', 250, 2, true, '2026-12-09 18:16:17.232539+00'),
	('phase_2', '"Bosnian Kingdom"', '"phase2"', '🏆', 300, 3, true, '2026-12-09 18:16:17.232539+00'),
	('phase_3', '"Pannonian Sailor"', '"Phase 3"', '🏆', 350, 4, true, '2026-12-09 18:16:17.232539+00'),
	('salt_city_winner', '"Salt City Winner"', '"Bingo - Salt City Winner"', '🏆', 400, 5, true, '2026-12-09 18:16:17.232539+00');


--
-- Data for Name: calendar_events; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO "public"."calendar_events" ("event_id", "title", "description", "start_time", "end_time", "location", "is_all_day", "category", "created_at") VALUES
	(1, 'Promocija monografije prof. dr. Najila Kurtića o Omladinskoj pruzi Brčko–Banovići', 'https://tztz.ba/ba/dogadaji/promocija-monografije-prof-dr-najila-kurtica-o-omladinskoj-pruzi-brcko-banovici/', '2026-11-05 23:00:00+00', '2026-11-06 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:55:37.526955+00'),
	(2, 'Kaliopi se nakon sedam godina vraća u Tuzlu', 'https://tztz.ba/ba/dogadaji/kaliopi-se-nakon-sedam-godina-vraca-u-tuzlu/', '2026-11-05 23:00:00+00', '2026-11-06 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:55:37.526955+00'),
	(3, 'Tri nove knjige iz legata Alispahić', 'https://tztz.ba/ba/dogadaji/tri-nove-knjige-iz-legata-alispahic/', '2026-11-06 23:00:00+00', '2026-11-07 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:55:37.526955+00'),
	(4, '„Mentalno razgibavanje – UŽIVO“ stiže u Tuzlu', 'https://tztz.ba/ba/dogadaji/mentalno-razgibavanje-uzivo-stize-u-tuzlu/', '2026-11-06 23:00:00+00', '2026-11-07 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:55:37.526955+00'),
	(5, 'Koncert Dua Dobrila i Dorian', 'https://tztz.ba/ba/dogadaji/koncert-dua-dobrila-i-dorian/', '2026-11-07 23:00:00+00', '2026-11-08 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:55:37.526955+00'),
	(6, 'Zmajevi u Tuzli kreću u borbu za Evropsko prvenstvo', 'https://tztz.ba/ba/dogadaji/zmajevi-u-tuzli-krecu-u-borbu-za-evropsko-prvenstvo/', '2026-11-07 23:00:00+00', '2026-11-08 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:55:37.526955+00'),
	(7, 'Promocija knjige ‘Kad sunce zalazi’ autorice Amile Zonić', 'https://tztz.ba/ba/dogadaji/promocija-knjige-kad-sunce-zalazi-autorice-amile-zonic/', '2026-11-10 23:00:00+00', '2026-11-11 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:55:37.526955+00'),
	(8, 'Uz gratis piće i kokice: U BKC Tuzla ciklus besplatnih filmskih projekcija za mlade', 'https://tztz.ba/ba/dogadaji/uz-gratis-pice-i-kokice-u-bkc-tuzla-ciklus-besplatnih-filmskih-projcija-za-mlade/', '2026-11-12 23:00:00+00', '2026-11-13 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:55:37.526955+00'),
	(9, '‘Malo nam za sreću treba’: Tradicionalni godišnji koncert Ansambla Iskre', 'https://tztz.ba/ba/dogadaji/malo-nam-za-srecu-treba-tradicionalni-godisnji-koncert-ansambla-iskre/', '2026-11-13 23:00:00+00', '2026-11-14 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:55:37.526955+00'),
	(10, 'Izložba kreativne fotografije ‘Zatvaranje kruga’, tuzlanskog fotografa Faruka Ibrahimovića', 'https://tztz.ba/ba/dogadaji/izlozba-kreativne-fotografije-zatvaranje-kruga-tuzlanskog-fotografa-faruka-ibrahimovica/', '2026-11-13 23:00:00+00', '2026-11-14 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:55:37.526955+00'),
	(11, 'Premijerno u BiH: „Jel’ slobodno?“', 'https://tztz.ba/ba/dogadaji/premijerno-u-bih-jel-slobodno/', '2026-11-16 23:00:00+00', '2026-11-17 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:55:37.526955+00'),
	(12, 'Predstava ‘Sarajevo – grad od snova’', 'https://tztz.ba/ba/dogadaji/predstava-sarajevo-grad-od-snova/', '2026-11-18 23:00:00+00', '2026-11-19 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:55:37.526955+00'),
	(13, '25. Međunarodni književni susreti „Cum grano salis“', 'https://tztz.ba/ba/dogadaji/25-medunarodni-knjizevni-susreti-cum-grano-salis/', '2026-11-18 23:00:00+00', '2026-11-19 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:55:37.526955+00'),
	(14, 'Izložba fotografija “Karl Paržik: Umjetnost arhitekture u Sarajevu” autora Eldina Imamovića', 'https://tztz.ba/ba/dogadaji/izlozba-fotografija-karl-parzik-umjetnost-arhitekture-u-sarajevu-autora-eldina-imamovica/', '2026-11-19 23:00:00+00', '2026-11-20 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:55:37.526955+00'),
	(15, 'Promocija knjige Dragana Bursaća ‘Hate poetry –Ubijte gada’', 'https://tztz.ba/ba/dogadaji/promocija-knjige-dragana-bursaca-hate-poetry-ubijte-gada/', '2026-11-19 23:00:00+00', '2026-11-20 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:55:37.526955+00'),
	(16, '‘Gradonačelnik ili Ovo je predstava o Mujagi Komadini’ – druga takmičarska predstava Tuzlanskih pozorišnih dana 2026.', 'https://tztz.ba/ba/dogadaji/gradonacelnik-ili-ovo-je-predstava-o-mujagi-komadini-druga-takmicarska-predstava-tuzlanskih-pozorisnih-dana-2026/', '2026-11-19 23:00:00+00', '2026-11-20 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:55:37.526955+00'),
	(17, 'Međunarodni književni susreti Cum Grano Salis: Dodjela nagrade ‘Meša Selimović’', 'https://tztz.ba/ba/dogadaji/medunarodni-knjizevni-susreti-cum-grano-salis-dodjela-nagrade-mesa-selimovic/', '2026-11-20 23:00:00+00', '2026-11-21 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:55:37.526955+00'),
	(18, 'Predstava ‘Ćelava pjevačica’', 'https://tztz.ba/ba/dogadaji/predstava-celava-pjevacica/', '2026-11-20 23:00:00+00', '2026-11-21 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:55:37.526955+00'),
	(19, 'Svečano otvorenje 20. sezone klizanja na Gradskom klizalištu Panonika', 'https://tztz.ba/ba/dogadaji/svecano-otvorenje-20-sezone-klizanja-na-gradskom-klizalistu-panonika/', '2026-11-20 23:00:00+00', '2026-11-21 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:55:37.526955+00'),
	(20, 'Predstava ‘Kriva’', 'https://tztz.ba/ba/dogadaji/predstava-kriva/', '2026-11-20 23:00:00+00', '2026-11-21 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:55:37.526955+00'),
	(21, 'Predstava ‘Odisej – stvaranje heroja’', 'https://tztz.ba/ba/dogadaji/predstava-odisej-stvaranje-heroja/', '2026-11-21 23:00:00+00', '2026-11-22 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:55:37.526955+00'),
	(22, '‘Ubistvo u Orijent Ekspresu’ peta takmičarska predstava Tuzlanskih pozorišnih dana 2026.', 'https://tztz.ba/ba/dogadaji/ubistvo-u-orijent-ekspresu-peta-takmicarska-predstava-tuzlanskih-pozorisnih-dana-2026/', '2026-11-22 23:00:00+00', '2026-11-23 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:55:37.526955+00'),
	(23, '‘Muzika na dar’: Svečani koncert povodom 50 godina Univerziteta u Tuzli i Dana državnosti Bosne i Hercegovine', 'https://tztz.ba/ba/dogadaji/muzika-na-dar-svecani-koncert-povodom-50-godina-univerziteta-u-tuzli-i-dana-drzavnosti-bosne-i-hercegovine/', '2026-11-22 23:00:00+00', '2026-11-23 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:55:37.526955+00'),
	(24, 'Promocija romana ‘Daleko mi lijepa kuća’ Ismeta Prcića u Tuzli', 'https://tztz.ba/ba/dogadaji/promocija-romana-daleko-mi-lijepa-kuca-ismeta-prcica-u-tuzli/', '2026-11-23 23:00:00+00', '2026-11-24 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:55:37.526955+00'),
	(25, '‘Kauboji’ Pozorišta Prijedor šesta takmičarska predstava Tuzlanskih pozorišnih dana 2026.', 'https://tztz.ba/ba/dogadaji/kauboji-pozorista-prijedor-sesta-takmicarska-predstava-tuzlanskih-pozorisnih-dana-2026/', '2026-11-23 23:00:00+00', '2026-11-24 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:55:37.526955+00'),
	(26, 'Predstava ‘Gospođa Olga’ sedma takmičarska predstava Tuzlanskih pozorišnih dana 2026.', 'https://tztz.ba/ba/dogadaji/predstava-gospoda-olga-sedma-takmicarska-predstava-tuzlanskih-pozorisnih-dana-2026/', '2026-11-25 23:00:00+00', '2026-11-26 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:55:37.526955+00'),
	(27, 'Komedija „Celo telo tu me boli“ sa Svetlanom Bojković', 'https://tztz.ba/ba/dogadaji/komedija-celo-telo-tu-me-boli-sa-svetlanom-bojkovic/', '2026-11-27 23:00:00+00', '2026-11-28 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:55:37.526955+00'),
	(28, 'Tuzlanski pozorišni dani 2026: Predstava ‘Filozofija palanke’', 'https://tztz.ba/ba/dogadaji/tuzlanski-pozorisni-dani-2026-predstava-filozofija-palanke/', '2026-11-28 23:00:00+00', '2026-11-29 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:55:37.526955+00'),
	(29, '23.TKT fest – Dani akademskog teatra 2026. i 2. TKT festić', 'https://tztz.ba/ba/dogadaji/23-tkt-fest-dani-akademskog-teatra-2026-i-2-tkt-festic/', '2026-11-28 23:00:00+00', '2026-11-29 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:55:37.526955+00'),
	(30, 'Rade Šerbedžija i Zapadni kolodvor: „Jesen stiže, dunjo moja“', 'https://tztz.ba/ba/dogadaji/rade-serbedzija-i-zapadni-kolodvor-jesen-stize-dunjo-moja/', '2026-12-06 23:00:00+00', '2026-12-07 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:55:37.526955+00'),
	(31, '‘Sve mi diraj, očevinu ne’ – 30 godina kasnije: Kultna komedija stiže u Tuzli', 'https://tztz.ba/ba/dogadaji/sve-mi-diraj-ocevinu-ne-30-godina-kasnije-kultna-komedija-stize-u-tuzli/', '2026-12-11 23:00:00+00', '2026-12-12 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:55:37.526955+00'),
	(32, 'Najljepša zimska bajka ‘Orašar’ stiže u Tuzlu', 'https://tztz.ba/ba/dogadaji/najljepsa-zimska-bajka-orasar-stize-u-tuzlu/', '2026-12-16 23:00:00+00', '2026-12-17 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:55:37.526955+00'),
	(33, 'Promocija monografije prof. dr. Najila Kurtića o Omladinskoj pruzi Brčko–Banovići', 'https://tztz.ba/ba/dogadaji/promocija-monografije-prof-dr-najila-kurtica-o-omladinskoj-pruzi-brcko-banovici/', '2026-11-05 23:00:00+00', '2026-11-06 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:56:30.100375+00'),
	(34, 'Kaliopi se nakon sedam godina vraća u Tuzlu', 'https://tztz.ba/ba/dogadaji/kaliopi-se-nakon-sedam-godina-vraca-u-tuzlu/', '2026-11-05 23:00:00+00', '2026-11-06 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:56:30.100375+00'),
	(35, 'Tri nove knjige iz legata Alispahić', 'https://tztz.ba/ba/dogadaji/tri-nove-knjige-iz-legata-alispahic/', '2026-11-06 23:00:00+00', '2026-11-07 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:56:30.100375+00'),
	(36, '„Mentalno razgibavanje – UŽIVO“ stiže u Tuzlu', 'https://tztz.ba/ba/dogadaji/mentalno-razgibavanje-uzivo-stize-u-tuzlu/', '2026-11-06 23:00:00+00', '2026-11-07 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:56:30.100375+00'),
	(37, 'Koncert Dua Dobrila i Dorian', 'https://tztz.ba/ba/dogadaji/koncert-dua-dobrila-i-dorian/', '2026-11-07 23:00:00+00', '2026-11-08 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:56:30.100375+00'),
	(38, 'Zmajevi u Tuzli kreću u borbu za Evropsko prvenstvo', 'https://tztz.ba/ba/dogadaji/zmajevi-u-tuzli-krecu-u-borbu-za-evropsko-prvenstvo/', '2026-11-07 23:00:00+00', '2026-11-08 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:56:30.100375+00'),
	(39, 'Promocija knjige ‘Kad sunce zalazi’ autorice Amile Zonić', 'https://tztz.ba/ba/dogadaji/promocija-knjige-kad-sunce-zalazi-autorice-amile-zonic/', '2026-11-10 23:00:00+00', '2026-11-11 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:56:30.100375+00'),
	(40, 'Uz gratis piće i kokice: U BKC Tuzla ciklus besplatnih filmskih projekcija za mlade', 'https://tztz.ba/ba/dogadaji/uz-gratis-pice-i-kokice-u-bkc-tuzla-ciklus-besplatnih-filmskih-projcija-za-mlade/', '2026-11-12 23:00:00+00', '2026-11-13 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:56:30.100375+00'),
	(41, '‘Malo nam za sreću treba’: Tradicionalni godišnji koncert Ansambla Iskre', 'https://tztz.ba/ba/dogadaji/malo-nam-za-srecu-treba-tradicionalni-godisnji-koncert-ansambla-iskre/', '2026-11-13 23:00:00+00', '2026-11-14 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:56:30.100375+00'),
	(42, 'Izložba kreativne fotografije ‘Zatvaranje kruga’, tuzlanskog fotografa Faruka Ibrahimovića', 'https://tztz.ba/ba/dogadaji/izlozba-kreativne-fotografije-zatvaranje-kruga-tuzlanskog-fotografa-faruka-ibrahimovica/', '2026-11-13 23:00:00+00', '2026-11-14 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:56:30.100375+00'),
	(43, 'Premijerno u BiH: „Jel’ slobodno?“', 'https://tztz.ba/ba/dogadaji/premijerno-u-bih-jel-slobodno/', '2026-11-16 23:00:00+00', '2026-11-17 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:56:30.100375+00'),
	(44, 'Predstava ‘Sarajevo – grad od snova’', 'https://tztz.ba/ba/dogadaji/predstava-sarajevo-grad-od-snova/', '2026-11-18 23:00:00+00', '2026-11-19 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:56:30.100375+00'),
	(45, '25. Međunarodni književni susreti „Cum grano salis“', 'https://tztz.ba/ba/dogadaji/25-medunarodni-knjizevni-susreti-cum-grano-salis/', '2026-11-18 23:00:00+00', '2026-11-19 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:56:30.100375+00'),
	(46, 'Izložba fotografija “Karl Paržik: Umjetnost arhitekture u Sarajevu” autora Eldina Imamovića', 'https://tztz.ba/ba/dogadaji/izlozba-fotografija-karl-parzik-umjetnost-arhitekture-u-sarajevu-autora-eldina-imamovica/', '2026-11-19 23:00:00+00', '2026-11-20 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:56:30.100375+00'),
	(47, 'Promocija knjige Dragana Bursaća ‘Hate poetry –Ubijte gada’', 'https://tztz.ba/ba/dogadaji/promocija-knjige-dragana-bursaca-hate-poetry-ubijte-gada/', '2026-11-19 23:00:00+00', '2026-11-20 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:56:30.100375+00'),
	(48, '‘Gradonačelnik ili Ovo je predstava o Mujagi Komadini’ – druga takmičarska predstava Tuzlanskih pozorišnih dana 2026.', 'https://tztz.ba/ba/dogadaji/gradonacelnik-ili-ovo-je-predstava-o-mujagi-komadini-druga-takmicarska-predstava-tuzlanskih-pozorisnih-dana-2026/', '2026-11-19 23:00:00+00', '2026-11-20 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:56:30.100375+00'),
	(49, 'Međunarodni književni susreti Cum Grano Salis: Dodjela nagrade ‘Meša Selimović’', 'https://tztz.ba/ba/dogadaji/medunarodni-knjizevni-susreti-cum-grano-salis-dodjela-nagrade-mesa-selimovic/', '2026-11-20 23:00:00+00', '2026-11-21 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:56:30.100375+00'),
	(50, 'Predstava ‘Ćelava pjevačica’', 'https://tztz.ba/ba/dogadaji/predstava-celava-pjevacica/', '2026-11-20 23:00:00+00', '2026-11-21 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:56:30.100375+00'),
	(51, 'Svečano otvorenje 20. sezone klizanja na Gradskom klizalištu Panonika', 'https://tztz.ba/ba/dogadaji/svecano-otvorenje-20-sezone-klizanja-na-gradskom-klizalistu-panonika/', '2026-11-20 23:00:00+00', '2026-11-21 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:56:30.100375+00'),
	(52, 'Predstava ‘Kriva’', 'https://tztz.ba/ba/dogadaji/predstava-kriva/', '2026-11-20 23:00:00+00', '2026-11-21 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:56:30.100375+00'),
	(53, 'Predstava ‘Odisej – stvaranje heroja’', 'https://tztz.ba/ba/dogadaji/predstava-odisej-stvaranje-heroja/', '2026-11-21 23:00:00+00', '2026-11-22 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:56:30.100375+00'),
	(54, '‘Ubistvo u Orijent Ekspresu’ peta takmičarska predstava Tuzlanskih pozorišnih dana 2026.', 'https://tztz.ba/ba/dogadaji/ubistvo-u-orijent-ekspresu-peta-takmicarska-predstava-tuzlanskih-pozorisnih-dana-2026/', '2026-11-22 23:00:00+00', '2026-11-23 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:56:30.100375+00'),
	(55, '‘Muzika na dar’: Svečani koncert povodom 50 godina Univerziteta u Tuzli i Dana državnosti Bosne i Hercegovine', 'https://tztz.ba/ba/dogadaji/muzika-na-dar-svecani-koncert-povodom-50-godina-univerziteta-u-tuzli-i-dana-drzavnosti-bosne-i-hercegovine/', '2026-11-22 23:00:00+00', '2026-11-23 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:56:30.100375+00'),
	(56, 'Promocija romana ‘Daleko mi lijepa kuća’ Ismeta Prcića u Tuzli', 'https://tztz.ba/ba/dogadaji/promocija-romana-daleko-mi-lijepa-kuca-ismeta-prcica-u-tuzli/', '2026-11-23 23:00:00+00', '2026-11-24 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:56:30.100375+00'),
	(57, '‘Kauboji’ Pozorišta Prijedor šesta takmičarska predstava Tuzlanskih pozorišnih dana 2026.', 'https://tztz.ba/ba/dogadaji/kauboji-pozorista-prijedor-sesta-takmicarska-predstava-tuzlanskih-pozorisnih-dana-2026/', '2026-11-23 23:00:00+00', '2026-11-24 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:56:30.100375+00'),
	(58, 'Predstava ‘Gospođa Olga’ sedma takmičarska predstava Tuzlanskih pozorišnih dana 2026.', 'https://tztz.ba/ba/dogadaji/predstava-gospoda-olga-sedma-takmicarska-predstava-tuzlanskih-pozorisnih-dana-2026/', '2026-11-25 23:00:00+00', '2026-11-26 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:56:30.100375+00'),
	(59, 'Komedija „Celo telo tu me boli“ sa Svetlanom Bojković', 'https://tztz.ba/ba/dogadaji/komedija-celo-telo-tu-me-boli-sa-svetlanom-bojkovic/', '2026-11-27 23:00:00+00', '2026-11-28 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:56:30.100375+00'),
	(60, 'Tuzlanski pozorišni dani 2026: Predstava ‘Filozofija palanke’', 'https://tztz.ba/ba/dogadaji/tuzlanski-pozorisni-dani-2026-predstava-filozofija-palanke/', '2026-11-28 23:00:00+00', '2026-11-29 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:56:30.100375+00'),
	(61, '23.TKT fest – Dani akademskog teatra 2026. i 2. TKT festić', 'https://tztz.ba/ba/dogadaji/23-tkt-fest-dani-akademskog-teatra-2026-i-2-tkt-festic/', '2026-11-28 23:00:00+00', '2026-11-29 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:56:30.100375+00'),
	(62, 'Rade Šerbedžija i Zapadni kolodvor: „Jesen stiže, dunjo moja“', 'https://tztz.ba/ba/dogadaji/rade-serbedzija-i-zapadni-kolodvor-jesen-stize-dunjo-moja/', '2026-12-06 23:00:00+00', '2026-12-07 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:56:30.100375+00'),
	(63, '‘Sve mi diraj, očevinu ne’ – 30 godina kasnije: Kultna komedija stiže u Tuzli', 'https://tztz.ba/ba/dogadaji/sve-mi-diraj-ocevinu-ne-30-godina-kasnije-kultna-komedija-stize-u-tuzli/', '2026-12-11 23:00:00+00', '2026-12-12 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:56:30.100375+00'),
	(64, 'Najljepša zimska bajka ‘Orašar’ stiže u Tuzlu', 'https://tztz.ba/ba/dogadaji/najljepsa-zimska-bajka-orasar-stize-u-tuzlu/', '2026-12-16 23:00:00+00', '2026-12-17 22:59:59+00', 'Tuzla', true, 'Događaji', '2026-11-29 16:56:30.100375+00'),
	(65, 'Promocija monografije prof. dr. Najila KurtiÄ‡a o Omladinskoj pruzi BrÄkoâ€“BanoviÄ‡i', 'https://tztz.ba/ba/dogadaji/promocija-monografije-prof-dr-najila-kurtica-o-omladinskoj-pruzi-brcko-banovici/', '2026-11-05 23:00:00+00', '2026-11-06 22:59:59+00', 'Tuzla', true, NULL, '2026-12-09 11:04:16.360323+00'),
	(66, 'Kaliopi se nakon sedam godina vraÄ‡a u Tuzlu', 'https://tztz.ba/ba/dogadaji/kaliopi-se-nakon-sedam-godina-vraca-u-tuzlu/', '2026-11-05 23:00:00+00', '2026-11-06 22:59:59+00', 'Tuzla', true, NULL, '2026-12-09 11:04:16.360323+00'),
	(67, 'Tri nove knjige iz legata AlispahiÄ‡', 'https://tztz.ba/ba/dogadaji/tri-nove-knjige-iz-legata-alispahic/', '2026-11-06 23:00:00+00', '2026-11-07 22:59:59+00', 'Tuzla', true, NULL, '2026-12-09 11:04:16.360323+00'),
	(68, 'â€žMentalno razgibavanje â€“ UÅ½IVOâ€œ stiÅ¾e u Tuzlu', 'https://tztz.ba/ba/dogadaji/mentalno-razgibavanje-uzivo-stize-u-tuzlu/', '2026-11-06 23:00:00+00', '2026-11-07 22:59:59+00', 'Tuzla', true, NULL, '2026-12-09 11:04:16.360323+00'),
	(69, 'Koncert Dua Dobrila i Dorian', 'https://tztz.ba/ba/dogadaji/koncert-dua-dobrila-i-dorian/', '2026-11-07 23:00:00+00', '2026-11-08 22:59:59+00', 'Tuzla', true, NULL, '2026-12-09 11:04:16.360323+00'),
	(70, 'Zmajevi u Tuzli kreÄ‡u u borbu za Evropsko prvenstvo', 'https://tztz.ba/ba/dogadaji/zmajevi-u-tuzli-krecu-u-borbu-za-evropsko-prvenstvo/', '2026-11-07 23:00:00+00', '2026-11-08 22:59:59+00', 'Tuzla', true, NULL, '2026-12-09 11:04:16.360323+00'),
	(71, 'Promocija knjige â€˜Kad sunce zalaziâ€™ autorice Amile ZoniÄ‡', 'https://tztz.ba/ba/dogadaji/promocija-knjige-kad-sunce-zalazi-autorice-amile-zonic/', '2026-11-10 23:00:00+00', '2026-11-11 22:59:59+00', 'Tuzla', true, NULL, '2026-12-09 11:04:16.360323+00'),
	(72, 'Uz gratis piÄ‡e i kokice: U BKC Tuzla ciklus besplatnih filmskih projekcija za mlade', 'https://tztz.ba/ba/dogadaji/uz-gratis-pice-i-kokice-u-bkc-tuzla-ciklus-besplatnih-filmskih-projekcija-za-mlade/', '2026-11-12 23:00:00+00', '2026-11-13 22:59:59+00', 'Tuzla', true, NULL, '2026-12-09 11:04:16.360323+00'),
	(73, 'â€˜Malo nam za sreÄ‡u trebaâ€™: Tradicionalni godiÅ¡nji koncert Ansambla Iskre', 'https://tztz.ba/ba/dogadaji/malo-nam-za-srecu-treba-tradicionalni-godisnji-koncert-ansambla-iskre/', '2026-11-13 23:00:00+00', '2026-11-14 22:59:59+00', 'Tuzla', true, NULL, '2026-12-09 11:04:16.360323+00'),
	(74, 'IzloÅ¾ba kreativne fotografije â€˜Zatvaranje krugaâ€™, tuzlanskog fotografa Faruka IbrahimoviÄ‡a', 'https://tztz.ba/ba/dogadaji/izlozba-kreativne-fotografije-zatvaranje-kruga-tuzlanskog-fotografa-faruka-ibrahimovica/', '2026-11-13 23:00:00+00', '2026-11-14 22:59:59+00', 'Tuzla', true, NULL, '2026-12-09 11:04:16.360323+00'),
	(75, 'Premijerno u BiH: â€žJelâ€™ slobodno?â€œ', 'https://tztz.ba/ba/dogadaji/premijerno-u-bih-jel-slobodno/', '2026-11-16 23:00:00+00', '2026-11-17 22:59:59+00', 'Tuzla', true, NULL, '2026-12-09 11:04:16.360323+00'),
	(76, 'Predstava â€˜Sarajevo â€“ grad od snovaâ€™', 'https://tztz.ba/ba/dogadaji/predstava-sarajevo-grad-od-snova/', '2026-11-18 23:00:00+00', '2026-11-19 22:59:59+00', 'Tuzla', true, NULL, '2026-12-09 11:04:16.360323+00'),
	(77, '25. MeÄ‘unarodni knjiÅ¾evni susreti â€žCum grano salisâ€œ', 'https://tztz.ba/ba/dogadaji/25-medunarodni-knjizevni-susreti-cum-grano-salis/', '2026-11-18 23:00:00+00', '2026-11-19 22:59:59+00', 'Tuzla', true, NULL, '2026-12-09 11:04:16.360323+00'),
	(78, 'IzloÅ¾ba fotografija â€œKarl ParÅ¾ik: Umjetnost arhitekture u Sarajevuâ€ autora Eldina ImamoviÄ‡a', 'https://tztz.ba/ba/dogadaji/izlozba-fotografija-karl-parzik-umjetnost-arhitekture-u-sarajevu-autora-eldina-imamovica/', '2026-11-19 23:00:00+00', '2026-11-20 22:59:59+00', 'Tuzla', true, NULL, '2026-12-09 11:04:16.360323+00'),
	(79, 'Promocija knjige Dragana BursaÄ‡a â€˜Hate poetry â€“Ubijte gadaâ€™', 'https://tztz.ba/ba/dogadaji/promocija-knjige-dragana-bursaca-hate-poetry-ubijte-gada/', '2026-11-19 23:00:00+00', '2026-11-20 22:59:59+00', 'Tuzla', true, NULL, '2026-12-09 11:04:16.360323+00'),
	(80, 'â€˜GradonaÄelnik ili Ovo je predstava o Mujagi Komadiniâ€™ â€“ druga takmiÄarska predstava Tuzlanskih pozoriÅ¡nih dana 2026.', 'https://tztz.ba/ba/dogadaji/gradonacelnik-ili-ovo-je-predstava-o-mujagi-komadini-druga-takmicarska-predstava-tuzlanskih-pozorisnih-dana-2026/', '2026-11-19 23:00:00+00', '2026-11-20 22:59:59+00', 'Tuzla', true, NULL, '2026-12-09 11:04:16.360323+00'),
	(81, 'MeÄ‘unarodni knjiÅ¾evni susreti Cum Grano Salis: Dodjela nagrade â€˜MeÅ¡a SelimoviÄ‡â€™', 'https://tztz.ba/ba/dogadaji/medunarodni-knjizevni-susreti-cum-grano-salis-dodjela-nagrade-mesa-selimovic/', '2026-11-20 23:00:00+00', '2026-11-21 22:59:59+00', 'Tuzla', true, NULL, '2026-12-09 11:04:16.360323+00'),
	(82, 'Predstava â€˜Ä†elava pjevaÄicaâ€™', 'https://tztz.ba/ba/dogadaji/predstava-celava-pjevacica/', '2026-11-20 23:00:00+00', '2026-11-21 22:59:59+00', 'Tuzla', true, NULL, '2026-12-09 11:04:16.360323+00'),
	(83, 'SveÄano otvorenje 20. sezone klizanja na Gradskom klizaliÅ¡tu Panonika', 'https://tztz.ba/ba/dogadaji/svecano-otvorenje-20-sezone-klizanja-na-gradskom-klizalistu-panonika/', '2026-11-20 23:00:00+00', '2026-11-21 22:59:59+00', 'Tuzla', true, NULL, '2026-12-09 11:04:16.360323+00'),
	(84, 'Predstava â€˜Krivaâ€™', 'https://tztz.ba/ba/dogadaji/predstava-kriva/', '2026-11-20 23:00:00+00', '2026-11-21 22:59:59+00', 'Tuzla', true, NULL, '2026-12-09 11:04:16.360323+00'),
	(85, 'Predstava â€˜Odisej â€“ stvaranje herojaâ€™', 'https://tztz.ba/ba/dogadaji/predstava-odisej-stvaranje-heroja/', '2026-11-21 23:00:00+00', '2026-11-22 22:59:59+00', 'Tuzla', true, NULL, '2026-12-09 11:04:16.360323+00'),
	(86, 'â€˜Ubistvo u Orijent Ekspresuâ€™ peta takmiÄarska predstava Tuzlanskih pozoriÅ¡nih dana 2026.', 'https://tztz.ba/ba/dogadaji/ubistvo-u-orijent-ekspresu-peta-takmicarska-predstava-tuzlanskih-pozorisnih-dana-2026/', '2026-11-22 23:00:00+00', '2026-11-23 22:59:59+00', 'Tuzla', true, NULL, '2026-12-09 11:04:16.360323+00'),
	(87, 'â€˜Muzika na darâ€™: SveÄani koncert povodom 50 godina Univerziteta u Tuzli i Dana drÅ¾avnosti Bosne i Hercegovine', 'https://tztz.ba/ba/dogadaji/muzika-na-dar-svecani-koncert-povodom-50-godina-univerziteta-u-tuzli-i-dana-drzavnosti-bosne-i-hercegovine/', '2026-11-22 23:00:00+00', '2026-11-23 22:59:59+00', 'Tuzla', true, NULL, '2026-12-09 11:04:16.360323+00'),
	(88, 'Promocija romana â€˜Daleko mi lijepa kuÄ‡aâ€™ Ismeta PrciÄ‡a u Tuzli', 'https://tztz.ba/ba/dogadaji/promocija-romana-daleko-mi-lijepa-kuca-ismeta-prcica-u-tuzli/', '2026-11-23 23:00:00+00', '2026-11-24 22:59:59+00', 'Tuzla', true, NULL, '2026-12-09 11:04:16.360323+00'),
	(89, 'â€˜Kaubojiâ€™ PozoriÅ¡ta Prijedor Å¡esta takmiÄarska predstava Tuzlanskih pozoriÅ¡nih dana 2026.', 'https://tztz.ba/ba/dogadaji/kauboji-pozorista-prijedor-sesta-takmicarska-predstava-tuzlanskih-pozorisnih-dana-2026/', '2026-11-23 23:00:00+00', '2026-11-24 22:59:59+00', 'Tuzla', true, NULL, '2026-12-09 11:04:16.360323+00'),
	(90, 'Predstava â€˜GospoÄ‘a Olgaâ€™ sedma takmiÄarska predstava Tuzlanskih pozoriÅ¡nih dana 2026.', 'https://tztz.ba/ba/dogadaji/predstava-gospoda-olga-sedma-takmicarska-predstava-tuzlanskih-pozorisnih-dana-2026/', '2026-11-25 23:00:00+00', '2026-11-26 22:59:59+00', 'Tuzla', true, NULL, '2026-12-09 11:04:16.360323+00'),
	(91, 'Komedija â€žCelo telo tu me boliâ€œ sa Svetlanom BojkoviÄ‡', 'https://tztz.ba/ba/dogadaji/komedija-celo-telo-tu-me-boli-sa-svetlanom-bojkovic/', '2026-11-27 23:00:00+00', '2026-11-28 22:59:59+00', 'Tuzla', true, NULL, '2026-12-09 11:04:16.360323+00'),
	(92, 'Tuzlanski pozoriÅ¡ni dani 2026: Predstava â€˜Filozofija palankeâ€™', 'https://tztz.ba/ba/dogadaji/tuzlanski-pozorisni-dani-2026-predstava-filozofija-palanke/', '2026-11-28 23:00:00+00', '2026-11-29 22:59:59+00', 'Tuzla', true, NULL, '2026-12-09 11:04:16.360323+00'),
	(93, '23.TKT fest â€“ Dani akademskog teatra 2026. i 2. TKT festiÄ‡', 'https://tztz.ba/ba/dogadaji/23-tkt-fest-dani-akademskog-teatra-2026-i-2-tkt-festic/', '2026-11-28 23:00:00+00', '2026-11-29 22:59:59+00', 'Tuzla', true, NULL, '2026-12-09 11:04:16.360323+00'),
	(94, 'Rade Å erbedÅ¾ija i Zapadni kolodvor: â€žJesen stiÅ¾e, dunjo mojaâ€œ', 'https://tztz.ba/ba/dogadaji/rade-serbedzija-i-zapadni-kolodvor-jesen-stize-dunjo-moja/', '2026-12-06 23:00:00+00', '2026-12-07 22:59:59+00', 'Tuzla', true, NULL, '2026-12-09 11:04:16.360323+00'),
	(95, 'â€˜Sve mi diraj, oÄevinu neâ€™ â€“ 30 godina kasnije: Kultna komedija stiÅ¾e u Tuzli', 'https://tztz.ba/ba/dogadaji/sve-mi-diraj-ocevinu-ne-30-godina-kasnije-kultna-komedija-stize-u-tuzli/', '2026-12-11 23:00:00+00', '2026-12-12 22:59:59+00', 'Tuzla', true, NULL, '2026-12-09 11:04:16.360323+00'),
	(96, 'NajljepÅ¡a zimska bajka â€˜OraÅ¡arâ€™ stiÅ¾e u Tuzlu', 'https://tztz.ba/ba/dogadaji/najljepsa-zimska-bajka-orasar-stize-u-tuzlu/', '2026-12-16 23:00:00+00', '2026-12-17 22:59:59+00', 'Tuzla', true, NULL, '2026-12-09 11:04:16.360323+00');


--
-- Data for Name: player_achievements; Type: TABLE DATA; Schema: public; Owner: postgres
--



--
-- Data for Name: profiles; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO "public"."profiles" ("id", "display_name", "created_at", "leaderboard_opt_in") VALUES
	('a399cc9a-688f-435d-8c1e-d505e48b6969', NULL, '2026-11-18 12:14:03.841596+00', false),
	('c418e45e-ffb8-4b42-a7e0-329e0bb5e5be', NULL, '2026-11-18 12:14:03.840177+00', false),
	('b32dbfb9-d9d7-4a46-bf94-93b03c17f058', NULL, '2026-11-18 22:15:42.779749+00', false),
	('3969c26f-78de-4aa8-90c1-e143652195a5', NULL, '2026-11-18 22:27:51.337127+00', false),
	('9308aa62-635c-443a-812a-892cb78453d2', 'aiso_tuzla', '2026-11-19 11:26:26.809897+00', false),
	('da098e84-ccaa-49b6-88dd-49934f4736bc', NULL, '2026-11-19 14:10:32.419041+00', false),
	('22d46f5b-df3a-416c-bc3b-2835046f2d73', NULL, '2026-11-19 14:10:32.418321+00', false),
	('67f35a0b-4a17-4da7-bb39-d1f3cf614aaa', NULL, '2026-11-19 14:13:36.656159+00', false),
	('070e0f1e-19f5-4668-a663-f4e6a3829c40', NULL, '2026-11-19 14:13:36.656163+00', false),
	('061c8dfc-4d13-4dcf-bdc2-a8e12afc553a', NULL, '2026-11-19 17:07:07.761305+00', false),
	('b9515092-1ea1-4e56-8a58-00ce6e43c9ff', 'asio_tuzla', '2026-11-19 17:54:44.272012+00', false),
	('eed3fc6f-ac03-4bae-95bc-6eb7c9dfbab5', 'Gost istraživač', '2026-11-19 23:23:34.087695+00', false),
	('ec7e5a75-d26d-4972-997f-0835ff57af62', 'Gost istraživač', '2026-11-20 09:16:05.448467+00', false),
	('a19656de-5c84-4b48-80f6-aeeb9114d12e', 'Gost istraživač', '2026-11-20 09:20:53.622723+00', false),
	('f3eb9982-9297-4ef0-ad1d-9e018827b6e7', NULL, '2026-11-20 11:53:03.025644+00', false),
	('00a3cc2f-280c-49a4-836c-97d91a109bee', 'Gost istraživač', '2026-11-20 14:20:03.665371+00', false),
	('6f753340-c0de-449d-acc6-edd8fa10c4fa', 'Gost istraživač', '2026-11-20 22:30:32.393814+00', false),
	('f18f06da-65ea-4ca1-ab8b-afe84efdd396', NULL, '2026-11-21 00:30:15.269947+00', false),
	('77fed865-b982-4dfe-a098-53b735fffd89', NULL, '2026-11-21 13:05:38.538377+00', false),
	('ac44c261-143a-48ca-a7ad-bd9de9ced4e8', NULL, '2026-11-21 13:08:40.651569+00', false),
	('168d2b8e-e783-4542-96f4-981937fb0b7f', NULL, '2026-11-21 13:09:32.034952+00', false),
	('c0110ad4-f68d-430b-b1c0-42f9aaf51182', NULL, '2026-11-21 13:09:58.49153+00', false),
	('3e461745-badf-48e7-a780-89c2bdd5e75d', NULL, '2026-11-21 13:10:26.906044+00', false),
	('23bf03bf-83fa-401c-bea4-8b4ca53e2879', NULL, '2026-11-21 13:10:45.402799+00', false),
	('ca34e91d-96c0-473e-be36-d2d43e345951', NULL, '2026-11-21 13:11:11.361287+00', false),
	('960d37de-660a-472b-a295-4ac1a520017d', 'Gost istraživač', '2026-11-22 00:21:24.978093+00', false),
	('61c1ec17-f88a-40b9-9bbf-be49f547d30d', 'Gost istraživač', '2026-11-22 00:39:24.497944+00', false),
	('6f5a1830-32bd-46c0-8658-20de2fc55d47', 'Gost istraživač', '2026-11-22 22:10:59.177627+00', false),
	('4b311a5c-6acb-4d30-972d-80dcfddfac4e', 'Gost istraživač', '2026-11-22 23:36:43.646515+00', false),
	('5221037b-9edd-46bd-93ed-a1200ed0ab1e', 'Gost istraživač', '2026-11-23 17:46:03.4382+00', false),
	('f96b8296-02e9-4199-98a1-04c8906a1969', 'Gost istraživač', '2026-11-24 14:20:50.985294+00', false),
	('ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 'Gost istraživač', '2026-11-25 11:53:38.635935+00', false),
	('4b709663-e9d0-45c1-bae3-8616296a80af', 'Gost istraživač', '2026-11-25 21:49:47.445691+00', false),
	('4d893441-212b-46b0-adae-ae44651070a6', 'Gost istraživač', '2026-11-25 22:52:13.609361+00', false),
	('86dc7295-f341-4731-a22c-8023d13e851d', 'Gost istraživač', '2026-11-27 22:41:50.005016+00', false),
	('068a0049-3abf-46f6-8a96-d9348dba3d87', 'Gost istraživač', '2026-11-28 00:57:25.945122+00', false),
	('babb4181-27dc-471a-a7bb-30bcce4f4ffe', 'Gost istraživač', '2026-11-28 20:00:34.998946+00', false),
	('f98c9cfd-fa3f-421a-8da2-8e3227edee31', 'Gost istraživač', '2026-11-29 23:08:45.954377+00', false),
	('af2027ae-4d01-4d63-80cd-d953d117439f', 'Gost istraživač', '2026-11-30 01:06:55.514553+00', false),
	('cc98682d-ef4a-495a-a7cd-e84e2dd007d8', 'Gost istraživač', '2026-11-30 19:55:43.269262+00', false),
	('3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 'Gost istraživač', '2026-12-01 00:26:01.550642+00', false),
	('7b5ee96f-0b69-49c3-8c6f-4d5ebd3088a7', 'Gost istraživač', '2026-12-03 16:16:49.49587+00', false),
	('bea11262-4dc6-42fa-bb8e-106c8443e36b', 'Gost istraživač', '2026-12-06 00:11:43.126088+00', false),
	('e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', 'Guest explorer', '2026-12-07 17:14:58.089869+00', false),
	('3ad29eb0-8670-46fd-bca4-a1dbe840212d', 'Guest explorer', '2026-12-07 18:52:09.341781+00', false),
	('d5f9cadc-91dc-4370-8216-85967481a7a5', 'Guest explorer', '2026-12-08 18:29:02.644292+00', false),
	('895bdfbf-cf17-4355-8636-bb9d3a9f2c62', 'Guest explorer', '2026-12-09 20:19:50.340362+00', false),
	('61e340cd-fbd6-4b92-94b5-65306d50d582', 'Guest explorer', '2026-12-09 21:07:22.783645+00', false),
	('34f9789e-3ec4-47c3-b292-4aff61090290', 'Guest explorer', '2026-12-09 21:23:47.126697+00', false),
	('3d118a01-f429-4e2d-99c4-bf667ff366a8', 'Guest explorer', '2026-12-10 20:04:52.287458+00', false),
	('f195b210-1481-41ec-9372-defb061d973e', 'Guest explorer', '2026-12-10 20:24:04.315537+00', false),
	('6e4bd0d1-d78e-4331-a2b8-f22e7ca2ea20', 'Guest explorer', '2026-12-11 16:08:45.333083+00', false),
	('d3af8388-baaf-4e51-95bf-231486b640dc', 'Guest explorer', '2026-12-11 16:49:13.213633+00', false);


--
-- Data for Name: quests; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO "public"."quests" ("id", "title", "description", "phase", "location", "radius_meters", "xp_reward", "is_active", "created_at", "qr_code_id", "gps_required") VALUES
	('trg_slobode', '{"bs": "Trg slobode", "en": "Freedom Square"}', '{"bs": "Najveći gradski trg u Bosni i Hercegovini, sa prepoznatljivom centralnom fontanom, historijskom arhitekturom i bogatim društvenim životom.", "en": "The largest city square in Bosnia and Herzegovina, home to the central fountain, historical architecture, and vibrant community life."}', 1, '0101000020E61000000C73277DC6AC3240520FD1E80E454640', 20, 100, true, '2026-11-15 15:56:12.510803+00', '9d9038afbe738593a930dd072586838bda83148ab6d1ebba40f1e8fac7e93cc5', true),
	('stara_cesma', '{"bs": "Stara Česma", "en": "Stara Česma (Old Town Fountain)"}', '{"bs": "Historijska kamena česma na Trgu slobode, prepoznatljiv simbol tuzlanske tradicije, gradske kulture i gostoprimstva kroz vijekove.", "en": "The historical public stone fountain at Freedom Square, an enduring symbol of Tuzla’s heritage, urban culture, and welcoming hospitality."}', 1, '0101000020E6100000E9D495CFF2AC3240FB90B75CFD444640', 20, 100, true, '2026-11-15 15:56:12.510803+00', '5f8ae3f8aa6e25fcf21570e336760b99d52700093038e6ca46e913f7d898708e', true),
	('kapija', '{"bs": "Kapija", "en": "Kapija Memorial"}', '{"bs": "Historijski spomenik u starom gradskom jezgru, posvećen nevino stradaloj tuzlanskoj omladini 25. maja 1995. godine.", "en": "Historic old town landmark and memorial square dedicated to the innocent young victims of the tragic May 25, 1995 shelling."}', 1, '0101000020E6100000F0C4AC1743AD32407E52EDD3F1444640', 20, 100, true, '2026-11-15 15:56:12.510803+00', '1e2cf5a0df6bf4ba9144fd46feb3fcccea22aaf75f8e37d4793ea9f85dfa3ae2', true),
	('mesa_selimovic', '{"bs": "Meša Selimović", "en": "Meša Selimović Monument"}', '{"bs": "Bronzani spomenik posvećen Meši Selimoviću, rođenom Tuzlaku i velikanu književnosti, autoru remek-djela Derviš i smrt.", "en": "Bronze statue commemorating Meša Selimović, Tuzla-born literary giant and author of Death and the Dervish."}', 1, '0101000020E610000011B68E6099AD32402D1A7CABBF444640', 20, 100, true, '2026-11-15 15:56:12.510803+00', 'b0cb45bf466836fc3778e463d6d1f58955b5914345b22668058072ed3b679c58', true),
	('tvrtko_park', '{"bs": "Park Kralja Tvrtka I", "en": "King Tvrtko Park"}', '{"bs": "Centralni gradski park kojim dominira grandiozni spomenik Kralju Tvrtku I Kotromaniću, prvom bosanskom kralju.", "en": "Central city park crowned by the grand bronze statue of King Tvrtko I Kotromanić, the first King of Bosnia."}', 2, '0101000020E6100000B04E3A36A7AD3240F9C500E4DF444640', 20, 100, true, '2026-11-15 15:56:12.510803+00', 'c5f2ff9e03d0b9f5f857a230ccb036dae7dc32c840e74fae24f4bc272ac1a240', true),
	('palancinkara', '{"bs": "Palačinkara kod Bagija", "en": "Bagi Crêperie"}', '{"bs": "Omiljena tuzlanska slatka destinacija, poznata po vrhunskim slatkim i slanim palačinkama, sushi palačinkama i poslasticama.", "en": "Tuzla’s favorite dessert destination, famous for artisanal sweet and savory crêpes, pancake sushi, and delicious treats."}', 2, '0101000020E61000006C6E96DC72AD3240EEF8E582E9444640', 20, 100, true, '2026-11-15 15:56:12.510803+00', 'ddddc281806c45ff09fd4a9a0d31004e152477b795b0ce2d87594bca631c5faf', true),
	('salt_square', '{"bs": "Solni trg", "en": "Salt Square"}', '{"bs": "Historijski trg posvećen tuzlanskoj 2.500 godina dugoj tradiciji eksploatacije soli, sa replikom neolitskog bunara za so.", "en": "A historical square commemorating Tuzla’s 2,500-year salt mining heritage, featuring a replica of an ancient Neolithic salt well."}', 2, '0101000020E6100000951007640AAD3240568E7F55E4444640', 20, 100, true, '2026-11-15 15:56:12.510803+00', 'b213dc10a764b84ba6906fc767902e61f2a1388cf5a3ad358d3cb7ffabb3f16d', true),
	('panonika', '{"bs": "Panonska jezera", "en": "Pannonian Salt Lakes"}', '{"bs": "Jedina slana jezera u Evropi smještena u samom centru grada, sa mineralnom slanom vodom i šljunčanim plažama.", "en": "Europe’s only salt lakes located right in a city center, offering mineral water, pebble beaches, and summer recreation."}', 3, '0101000020E61000004206F2ECF2AD32407D073F7100454640', 20, 100, true, '2026-11-15 15:56:12.510803+00', 'fa5411b3cea44defd636266b8b88a08e98082674889c988743788c8db0b501dd', true),
	('slapovi', '{"bs": "Slani slapovi Panonika", "en": "Saline Waterfalls"}', '{"bs": "Kaskadni slani slapovi u sklopu kompleksa Panonskih jezera, koji pružaju prirodnu aerosolnu inhalaciju i osvježenje.", "en": "Cascading saline waterfalls inside the Pannonian Lakes complex, providing natural inhalation therapy and refreshing relaxation."}', 3, '0101000020E6100000DECE19AC93AE32405A3B9B9F2C454640', 20, 100, true, '2026-11-15 15:56:12.510803+00', '0898ecfd6ae67a3054079d8f3094cdebc1e346963467ce3a2878487828cae745', true),
	('slana_banja', '{"bs": "Slana Banja", "en": "Slana Banja Park"}', '{"bs": "Prelijepi memorijalni park i šetalište sa uređenim stazama, vidikovcima i historijskim spomenicima Tuzle.", "en": "A peaceful hilltop memorial park and recreational forest with lush walking avenues, viewpoints, and historical monuments."}', 3, '0101000020E6100000373465A71FB032401D1D5723BB444640', 20, 100, true, '2026-11-15 15:56:12.510803+00', '449acf78cb9f0736522b6b23c474a0f7199a9dccaea3b236f1f0275613061e94', true),
	('atelje_ismet', '{"bs": "Atelje Ismet Mujezinović", "en": "Atelier Ismet Mujezinović"}', '{"bs": "Memorijalni atelje i umjetnička galerija posvećena Ismetu Mujezinoviću, jednom od najistaknutijih bosanskohercegovačkih slikara.", "en": "The memorial studio and art gallery honoring Ismet Mujezinović, one of Bosnia and Herzegovina’s greatest fine artists."}', 3, '0101000020E61000005B17C8FD58AE324097546D37C1444640', 20, 100, true, '2026-11-15 15:56:12.510803+00', '797af6a7e0b4f3c4a72a15f9f6dac0ce501829379d13c575afb5bf67f7f51396', true),
	('bingo_city_centar', '{"bs": "Bingo City Centar", "en": "Bingo City Center"}', '{"bs": "Vodeći moderni centar za kupovinu, gastronomiju i zabavu u regiji Tuzle, sa svjetskim brendovima i multipleks kinom.", "en": "The premier modern shopping, dining, and entertainment destination in the region with world brands and cinemas."}', 4, '0101000020E61000009D6516A1D8A6324079573D601E444640', 20, 100, true, '2026-11-15 15:56:12.510803+00', 'd94303b85cfad40253291108be7f5f6ffd86a46547e16c67b29a3a7a1d730dd6', true);


--
-- Data for Name: quest_completions; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO "public"."quest_completions" ("id", "player_id", "quest_id", "xp_awarded", "completed_at") VALUES
	('3517d46f-28ca-42ee-969c-1abe3b1756a3', 'ac44c261-143a-48ca-a7ad-bd9de9ced4e8', 'trg_slobode', 100, '2026-11-21 13:08:40.928179+00'),
	('40484a62-7c3c-4dec-a221-86890713f7e4', 'ac44c261-143a-48ca-a7ad-bd9de9ced4e8', 'stara_cesma', 100, '2026-11-21 13:08:41.297284+00'),
	('730be5e4-40d5-4a14-b2ef-cb1066ce265d', '168d2b8e-e783-4542-96f4-981937fb0b7f', 'kapija', 100, '2026-11-21 13:09:32.17524+00'),
	('2a15168c-a1d3-49ef-8fbf-ac649acde698', 'c0110ad4-f68d-430b-b1c0-42f9aaf51182', 'mesa_selimovic', 100, '2026-11-21 13:09:58.612789+00'),
	('1760deb7-ad81-41c7-abf8-87d423d76d88', '3e461745-badf-48e7-a780-89c2bdd5e75d', 'tvrtko_park', 100, '2026-11-21 13:10:27.187982+00'),
	('f94d993a-b834-4352-80eb-81404d80b622', 'ca34e91d-96c0-473e-be36-d2d43e345951', 'salt_square', 100, '2026-11-21 13:11:11.573783+00'),
	('41f03b98-a9a8-460c-a3fa-66c43e957d6f', '61c1ec17-f88a-40b9-9bbf-be49f547d30d', 'mesa_selimovic', 100, '2026-11-22 00:39:25.013754+00'),
	('9c0ad967-99ec-4b8f-ab65-4fbfaa7ff44c', '61c1ec17-f88a-40b9-9bbf-be49f547d30d', 'kapija', 100, '2026-11-22 00:41:15.88868+00'),
	('3d0abdab-db2a-4f8c-94af-98a7b5c5c694', '61c1ec17-f88a-40b9-9bbf-be49f547d30d', 'stara_cesma', 100, '2026-11-22 00:42:04.353572+00'),
	('ee1cc39b-eaa2-4292-997e-524c72ad2642', '61c1ec17-f88a-40b9-9bbf-be49f547d30d', 'trg_slobode', 100, '2026-11-22 00:43:17.870358+00'),
	('ae43284b-505f-427e-8592-5abd5935aee1', '61c1ec17-f88a-40b9-9bbf-be49f547d30d', 'tvrtko_park', 100, '2026-11-22 00:45:25.712095+00'),
	('0cad4e11-c444-4488-98a1-96625b07dcdd', 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'mesa_selimovic', 100, '2026-11-22 23:46:57.43983+00'),
	('5a20e5fe-a238-40b5-bf91-551197e03f78', 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'trg_slobode', 100, '2026-11-22 23:48:26.661423+00'),
	('926969fa-4113-4d1f-aa72-b60b9d729c3b', 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'stara_cesma', 100, '2026-11-22 23:49:18.709998+00'),
	('444c5121-a9c8-4bc5-ae53-78dd3b29ac60', 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'kapija', 100, '2026-11-22 23:51:52.005043+00'),
	('22a66cce-bcde-40a9-ac4f-d41cdbd97b32', 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'tvrtko_park', 100, '2026-11-22 23:53:02.032539+00'),
	('3cf80ac4-38ef-459d-bd5d-b0c128a5bb92', 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'salt_square', 100, '2026-11-23 19:32:31.670593+00'),
	('1d810424-355e-48c9-b9a1-8ea5c20e78e9', 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'palancinkara', 100, '2026-11-23 20:02:55.487047+00'),
	('ea5cdfa6-8a5b-4b1c-a4e5-d400fe12407c', 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'panonika', 100, '2026-11-23 20:06:03.079764+00'),
	('5d04da3e-5ed7-4a41-9c50-e2793a447ca1', 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'slapovi', 100, '2026-11-23 20:08:38.963513+00'),
	('df260347-79ef-4c0a-a945-48ab6373221b', 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'slana_banja', 100, '2026-11-23 20:10:59.715315+00'),
	('2185fce4-2b92-429e-a6b2-8eb8b1d2f6cf', 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'atelje_ismet', 100, '2026-11-23 20:17:45.119142+00'),
	('28e8b60c-71b6-40b8-842c-25d106c9b61f', 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'bingo_city_centar', 100, '2026-11-23 20:22:22.704916+00'),
	('5fe9d6a6-af0b-4639-892e-f78c2a392cf4', 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 'trg_slobode', 100, '2026-11-25 11:53:39.70025+00'),
	('2f3d889c-99d8-4b88-a5dc-8b7ebceaf941', 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 'stara_cesma', 100, '2026-11-25 11:55:19.962206+00'),
	('b72ac1e1-a1e8-4a23-a5ea-4863fe30aef7', 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 'kapija', 100, '2026-11-25 11:56:42.464527+00'),
	('ee9f46bb-4f4a-412f-afe3-9e7a0fb91353', 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 'mesa_selimovic', 100, '2026-11-25 11:58:05.219998+00'),
	('c39eb56f-854c-41f8-8cfa-2bab9a580392', 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 'tvrtko_park', 100, '2026-11-25 11:59:50.066868+00'),
	('e7310165-02d5-488b-86d7-d22f8d746392', 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 'palancinkara', 100, '2026-11-25 12:03:15.172135+00'),
	('5a0ae48d-ffd5-4d62-818e-6d55847512c8', 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 'salt_square', 100, '2026-11-25 12:04:28.698243+00'),
	('bcefd39a-94c3-42aa-99a8-d3923945b979', 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 'panonika', 100, '2026-11-25 12:08:01.062733+00'),
	('b86389ca-1ece-430a-a0af-4bd4a50a5d1b', 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 'slapovi', 100, '2026-11-25 12:09:48.415205+00'),
	('b7965ac6-c96b-4622-8e69-ede04cc39cc5', 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 'slana_banja', 100, '2026-11-25 12:13:21.866758+00'),
	('7c6f2526-1c7b-4db8-a3a7-f8c74b438d4d', 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 'atelje_ismet', 100, '2026-11-25 12:15:11.379678+00'),
	('3e5117ff-78bc-4455-82cd-840d6257a660', 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 'bingo_city_centar', 100, '2026-11-25 12:19:15.651295+00'),
	('76fa4af2-8ba6-4559-a98f-53117fccc00d', '068a0049-3abf-46f6-8a96-d9348dba3d87', 'trg_slobode', 100, '2026-11-28 00:57:26.932554+00'),
	('0a66e423-541b-4a76-ba34-1693d7eef3cb', '068a0049-3abf-46f6-8a96-d9348dba3d87', 'stara_cesma', 100, '2026-11-28 00:58:26.965211+00'),
	('ecbadc1d-066d-4cbd-9f33-b026dfafc816', '068a0049-3abf-46f6-8a96-d9348dba3d87', 'kapija', 100, '2026-11-28 01:00:05.312409+00'),
	('e1281ee9-79db-4b94-8d25-6671c6591271', '068a0049-3abf-46f6-8a96-d9348dba3d87', 'mesa_selimovic', 100, '2026-11-28 01:00:59.904021+00'),
	('8a687453-9082-4df4-9a6c-b5967f378b17', '068a0049-3abf-46f6-8a96-d9348dba3d87', 'tvrtko_park', 100, '2026-11-28 01:05:45.536115+00'),
	('17a7731f-f53c-4208-948d-8efc3a622930', '068a0049-3abf-46f6-8a96-d9348dba3d87', 'palancinkara', 100, '2026-11-28 01:09:34.726266+00'),
	('79facb59-132a-442e-a9e2-31725969e2ff', '068a0049-3abf-46f6-8a96-d9348dba3d87', 'salt_square', 100, '2026-11-28 01:10:18.913765+00'),
	('f2143b9f-82a8-447b-81ca-58b3157e33e6', '068a0049-3abf-46f6-8a96-d9348dba3d87', 'panonika', 100, '2026-11-28 01:11:11.784356+00'),
	('06a49706-239a-45d4-83b3-16adcc75d1c0', '068a0049-3abf-46f6-8a96-d9348dba3d87', 'slapovi', 100, '2026-11-28 01:12:03.635815+00'),
	('615ed139-f523-47ca-b223-d08144e94100', 'af2027ae-4d01-4d63-80cd-d953d117439f', 'trg_slobode', 100, '2026-11-30 11:43:10.974342+00'),
	('0b76a3a2-9795-4b46-864e-950f3ae02f17', 'af2027ae-4d01-4d63-80cd-d953d117439f', 'stara_cesma', 100, '2026-11-30 11:43:41.627553+00'),
	('c53eb437-400d-4f4e-9a7c-5918dcc04f27', 'af2027ae-4d01-4d63-80cd-d953d117439f', 'kapija', 100, '2026-11-30 11:45:04.619868+00'),
	('0b6e2bf7-c7c4-47c3-9d7d-195b420e6016', 'af2027ae-4d01-4d63-80cd-d953d117439f', 'mesa_selimovic', 100, '2026-11-30 11:46:23.892735+00'),
	('9401b707-1c55-43ee-b8e4-f36460653391', 'af2027ae-4d01-4d63-80cd-d953d117439f', 'tvrtko_park', 100, '2026-11-30 11:48:23.336977+00'),
	('fef12c0c-0dae-4aaa-a8e9-25cd9491893a', 'af2027ae-4d01-4d63-80cd-d953d117439f', 'palancinkara', 100, '2026-11-30 11:51:02.916112+00'),
	('7c430953-07b8-4988-9cee-7bf86431cbb8', 'af2027ae-4d01-4d63-80cd-d953d117439f', 'salt_square', 100, '2026-11-30 11:52:36.128372+00'),
	('f5c8020c-fcd8-4966-b79f-97a57b4beb2a', 'af2027ae-4d01-4d63-80cd-d953d117439f', 'panonika', 100, '2026-11-30 11:54:15.391393+00'),
	('3ff82260-a8fe-44ba-abee-7fe5670d1956', 'af2027ae-4d01-4d63-80cd-d953d117439f', 'slapovi', 100, '2026-11-30 11:55:38.281441+00'),
	('ced5ff7d-1f6a-47fa-a8ea-2948c01312f8', 'af2027ae-4d01-4d63-80cd-d953d117439f', 'slana_banja', 100, '2026-11-30 11:56:48.606629+00'),
	('d3c3b599-63cd-493e-8d63-f440afd947fc', 'af2027ae-4d01-4d63-80cd-d953d117439f', 'atelje_ismet', 100, '2026-11-30 11:59:22.988986+00'),
	('074c84d0-4292-45dc-bb63-464570ed3798', 'af2027ae-4d01-4d63-80cd-d953d117439f', 'bingo_city_centar', 100, '2026-11-30 12:02:54.886563+00'),
	('61771153-387f-4fb9-89bc-582faa2e13ac', '068a0049-3abf-46f6-8a96-d9348dba3d87', 'slana_banja', 100, '2026-12-02 19:01:05.991058+00'),
	('9b79217a-9a32-4575-a4c5-efba88ad4935', '068a0049-3abf-46f6-8a96-d9348dba3d87', 'atelje_ismet', 100, '2026-12-02 19:05:16.858607+00'),
	('c442243a-a525-4852-89b8-393a04bb2335', '068a0049-3abf-46f6-8a96-d9348dba3d87', 'bingo_city_centar', 100, '2026-12-02 19:08:44.40317+00'),
	('603ddc42-d12e-4091-af42-aa0ab449b338', '6f5a1830-32bd-46c0-8658-20de2fc55d47', 'trg_slobode', 100, '2026-12-02 23:30:49.567744+00'),
	('81681db5-1327-4bd2-8cb4-5217a4e5a9fd', '6f5a1830-32bd-46c0-8658-20de2fc55d47', 'stara_cesma', 100, '2026-12-02 23:31:24.011045+00'),
	('64d76e19-92c6-4882-9845-d4ec6cd2ae5e', '6f5a1830-32bd-46c0-8658-20de2fc55d47', 'kapija', 100, '2026-12-02 23:31:59.582652+00'),
	('5bcfa297-841b-476d-bca6-de672aca8b98', '6f5a1830-32bd-46c0-8658-20de2fc55d47', 'mesa_selimovic', 100, '2026-12-02 23:32:32.488688+00'),
	('72f3cf40-c5a4-4b01-800f-f3ab25ecceeb', '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 'trg_slobode', 100, '2026-12-03 22:30:02.476275+00'),
	('d8978929-eaaf-4cff-9a83-0748f3d233c4', '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 'stara_cesma', 100, '2026-12-03 22:30:51.803969+00'),
	('98e34318-699c-49a3-be72-396d4ee076af', '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 'kapija', 100, '2026-12-03 22:32:30.387675+00'),
	('da9fefbe-3882-45ad-948f-535efcba9b2e', '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 'mesa_selimovic', 100, '2026-12-03 22:33:12.1467+00'),
	('8af31205-5780-4511-af71-3c24d481de6f', '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 'tvrtko_park', 100, '2026-12-03 22:34:16.910027+00'),
	('3d981a30-a668-4aa1-987a-d374961c1eb5', '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 'palancinkara', 100, '2026-12-03 22:41:41.903543+00'),
	('5dea9cb6-1a4c-4fa5-bfee-fe0143795bcf', '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 'salt_square', 100, '2026-12-03 22:42:38.317141+00'),
	('1c35dc09-ad2f-4ef5-8c17-50940d313304', '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 'panonika', 100, '2026-12-04 00:42:12.132887+00'),
	('2f14df1a-ed2c-4d89-878c-61fe60bc70ba', '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 'slapovi', 100, '2026-12-04 00:42:54.315895+00'),
	('7360994b-b2a5-4adb-968f-f8cf2a817f05', '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 'slana_banja', 100, '2026-12-04 00:43:46.875912+00'),
	('f7ffa0ca-4fd7-483a-a1a8-a2921b77515e', '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 'atelje_ismet', 100, '2026-12-04 00:45:08.286321+00'),
	('d095272a-e59a-401f-9458-6b56c359edd6', 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', 'trg_slobode', 100, '2026-12-08 22:11:42.734555+00'),
	('a5447bba-ec38-4542-b0c8-8b38763a0edc', 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', 'stara_cesma', 100, '2026-12-08 22:12:26.176317+00'),
	('4ed64faf-0c35-4bde-8db4-026c9143c2f0', 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', 'kapija', 100, '2026-12-08 22:13:12.914907+00'),
	('5b692837-36c8-445f-b9b9-2f49fecf5887', 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', 'mesa_selimovic', 100, '2026-12-08 22:14:12.054031+00'),
	('8f3257b0-98ba-42a4-9b46-0a411bf0c611', 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', 'tvrtko_park', 100, '2026-12-08 22:22:36.060128+00'),
	('eb7fe4be-f841-454f-8389-0ff665e69547', 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', 'palancinkara', 100, '2026-12-08 22:28:24.107093+00'),
	('a8c08f59-4d99-41bd-ba3e-2456be82f8e4', 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', 'salt_square', 100, '2026-12-08 22:30:18.076859+00');


--
-- Data for Name: quest_step_stats; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO "public"."quest_step_stats" ("user_id", "steps_by_phase", "distance_meters_by_phase", "calories_by_phase", "total_steps", "total_distance_meters", "total_calories", "bonus_xp", "weight_kg", "height_cm", "updated_at") VALUES
	('6f5a1830-32bd-46c0-8658-20de2fc55d47', '{"1": 194, "2": 3, "3": 0, "4": 0}', '{"1": 0, "2": 0, "3": 0, "4": 0}', '{"1": 0, "2": 0, "3": 0, "4": 0}', 197, 0, 0, 0, 70, NULL, '2026-12-09 21:08:54.095+00'),
	('e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', '{"1": 59, "2": 0, "3": 0, "4": 0}', '{"1": 45.22436918599874, "2": 0, "3": 0, "4": 0}', '{"1": 3.2761348888888886, "2": 0, "3": 0, "4": 0}', 59, 45.22436918599874, 3.2761348888888886, 0, 88, 182, '2026-12-11 17:19:32.358+00');


--
-- Data for Name: user_roles; Type: TABLE DATA; Schema: public; Owner: postgres
--



--
-- Data for Name: verification_attempts; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO "public"."verification_attempts" ("id", "player_id", "quest_id", "method", "succeeded", "failure_reason", "distance_meters", "created_at") OVERRIDING SYSTEM VALUE VALUES
	(1, 'b32dbfb9-d9d7-4a46-bf94-93b03c17f058', 'trg_slobode', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 09:06:03.639185+00'),
	(2, 'b32dbfb9-d9d7-4a46-bf94-93b03c17f058', 'trg_slobode', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 09:06:15.249696+00'),
	(3, 'b32dbfb9-d9d7-4a46-bf94-93b03c17f058', 'tvrtko_park', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 09:06:25.983192+00'),
	(4, 'b32dbfb9-d9d7-4a46-bf94-93b03c17f058', 'tvrtko_park', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 09:06:26.39323+00'),
	(5, 'b32dbfb9-d9d7-4a46-bf94-93b03c17f058', 'stara_cesma', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 09:06:29.8249+00'),
	(6, 'b32dbfb9-d9d7-4a46-bf94-93b03c17f058', 'salt_square', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 09:06:34.46027+00'),
	(7, 'b32dbfb9-d9d7-4a46-bf94-93b03c17f058', 'kapija', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 09:06:39.784043+00'),
	(8, 'b32dbfb9-d9d7-4a46-bf94-93b03c17f058', 'kapija', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 09:06:39.982206+00'),
	(9, 'b32dbfb9-d9d7-4a46-bf94-93b03c17f058', 'trg_slobode', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 09:08:30.157973+00'),
	(10, 'b32dbfb9-d9d7-4a46-bf94-93b03c17f058', 'trg_slobode', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 09:09:27.123872+00'),
	(11, 'b32dbfb9-d9d7-4a46-bf94-93b03c17f058', 'salt_square', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 09:09:46.345082+00'),
	(12, 'b32dbfb9-d9d7-4a46-bf94-93b03c17f058', 'atelje_ismet', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 09:09:51.761619+00'),
	(13, 'b32dbfb9-d9d7-4a46-bf94-93b03c17f058', 'slana_banja', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 09:09:56.439757+00'),
	(14, 'b32dbfb9-d9d7-4a46-bf94-93b03c17f058', 'bingo_city_centar', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 09:09:59.681862+00'),
	(15, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'trg_slobode', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 09:16:05.989841+00'),
	(16, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'trg_slobode', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 12:33:12.075448+00'),
	(17, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'trg_slobode', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 12:34:21.067991+00'),
	(18, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'trg_slobode', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 12:34:21.247348+00'),
	(19, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'stara_cesma', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 12:36:13.191146+00'),
	(20, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'stara_cesma', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 12:36:37.141255+00'),
	(21, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'stara_cesma', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 12:36:37.422329+00'),
	(22, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'stara_cesma', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 12:37:23.982112+00'),
	(23, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'tvrtko_park', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 12:37:33.020307+00'),
	(24, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'panonika', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 12:37:39.10459+00'),
	(25, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'bingo_city_centar', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 12:37:44.169852+00'),
	(26, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'atelje_ismet', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 12:37:49.19738+00'),
	(27, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'trg_slobode', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 12:39:00.394206+00'),
	(28, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'trg_slobode', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 12:40:05.32643+00'),
	(29, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'trg_slobode', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 12:50:33.827286+00'),
	(30, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'trg_slobode', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 12:52:10.891598+00'),
	(31, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'trg_slobode', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 12:52:11.098289+00'),
	(32, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'trg_slobode', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 13:32:47.556248+00'),
	(33, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'tvrtko_park', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 13:33:02.505614+00'),
	(34, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'stara_cesma', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 13:33:10.586754+00'),
	(35, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'salt_square', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 13:33:14.609551+00'),
	(36, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'salt_square', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 13:33:14.836985+00'),
	(37, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'salt_square', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 13:33:16.945383+00'),
	(38, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'mesa_selimovic', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 13:33:22.720756+00'),
	(39, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'trg_slobode', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 13:33:44.127059+00'),
	(40, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'trg_slobode', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 13:55:54.845541+00'),
	(41, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'trg_slobode', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-20 13:55:55.093275+00'),
	(42, '77fed865-b982-4dfe-a098-53b735fffd89', 'trg_slobode', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-21 13:05:39.25863+00'),
	(43, '77fed865-b982-4dfe-a098-53b735fffd89', 'trg_slobode', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-21 13:05:39.385563+00'),
	(44, 'ac44c261-143a-48ca-a7ad-bd9de9ced4e8', 'trg_slobode', 'qr_gps', true, NULL, 0.00, '2026-11-21 13:08:40.928179+00'),
	(45, 'ac44c261-143a-48ca-a7ad-bd9de9ced4e8', 'stara_cesma', 'qr_gps', true, NULL, 11.11, '2026-11-21 13:08:41.297284+00'),
	(46, 'ac44c261-143a-48ca-a7ad-bd9de9ced4e8', 'kapija', 'qr_gps', false, 'outside_radius', 38.89, '2026-11-21 13:08:41.394383+00'),
	(47, '168d2b8e-e783-4542-96f4-981937fb0b7f', 'kapija', 'qr_gps', true, NULL, 0.00, '2026-11-21 13:09:32.17524+00'),
	(48, '168d2b8e-e783-4542-96f4-981937fb0b7f', 'kapija', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-21 13:09:32.320745+00'),
	(49, '168d2b8e-e783-4542-96f4-981937fb0b7f', 'kapija', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-21 13:09:32.411211+00'),
	(50, '168d2b8e-e783-4542-96f4-981937fb0b7f', 'kapija', 'qr_gps', false, 'already_completed', NULL, '2026-11-21 13:09:32.489023+00'),
	(51, '168d2b8e-e783-4542-96f4-981937fb0b7f', 'kapija', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-21 13:09:32.566688+00'),
	(52, 'c0110ad4-f68d-430b-b1c0-42f9aaf51182', 'mesa_selimovic', 'qr_gps', true, NULL, 0.00, '2026-11-21 13:09:58.612789+00'),
	(53, '3e461745-badf-48e7-a780-89c2bdd5e75d', 'tvrtko_park', 'qr_gps', true, NULL, 0.00, '2026-11-21 13:10:27.187982+00'),
	(54, '23bf03bf-83fa-401c-bea4-8b4ca53e2879', 'salt_square', 'qr_gps', false, 'invalid_qr', NULL, '2026-11-21 13:10:45.752192+00'),
	(55, 'ca34e91d-96c0-473e-be36-d2d43e345951', 'salt_square', 'qr_gps', true, NULL, 0.00, '2026-11-21 13:11:11.573783+00'),
	(56, '61c1ec17-f88a-40b9-9bbf-be49f547d30d', 'mesa_selimovic', 'qr_gps', true, NULL, 10.00, '2026-11-22 00:39:25.013754+00'),
	(57, '61c1ec17-f88a-40b9-9bbf-be49f547d30d', 'kapija', 'qr_gps', false, 'outside_radius', 21.52, '2026-11-22 00:40:49.06072+00'),
	(58, '61c1ec17-f88a-40b9-9bbf-be49f547d30d', 'kapija', 'qr_gps', true, NULL, 16.00, '2026-11-22 00:41:15.88868+00'),
	(59, '61c1ec17-f88a-40b9-9bbf-be49f547d30d', 'stara_cesma', 'qr_gps', true, NULL, 9.27, '2026-11-22 00:42:04.353572+00'),
	(60, '61c1ec17-f88a-40b9-9bbf-be49f547d30d', 'trg_slobode', 'qr_gps', false, 'outside_radius', 22.43, '2026-11-22 00:42:53.454227+00'),
	(61, '61c1ec17-f88a-40b9-9bbf-be49f547d30d', 'trg_slobode', 'qr_gps', true, NULL, 11.25, '2026-11-22 00:43:17.870358+00'),
	(62, '61c1ec17-f88a-40b9-9bbf-be49f547d30d', 'trg_slobode', 'qr_gps', false, 'already_completed', NULL, '2026-11-22 00:43:18.14481+00'),
	(63, '61c1ec17-f88a-40b9-9bbf-be49f547d30d', 'tvrtko_park', 'qr_gps', true, NULL, 6.98, '2026-11-22 00:45:25.712095+00'),
	(64, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'mesa_selimovic', 'qr_gps', true, NULL, 10.26, '2026-11-22 23:46:57.43983+00'),
	(65, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'trg_slobode', 'qr_gps', true, NULL, 14.59, '2026-11-22 23:48:26.661423+00'),
	(66, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'trg_slobode', 'qr_gps', false, 'already_completed', NULL, '2026-11-22 23:48:27.609902+00'),
	(67, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'stara_cesma', 'qr_gps', true, NULL, 18.27, '2026-11-22 23:49:18.709998+00'),
	(68, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'kapija', 'qr_gps', false, 'outside_radius', 21.72, '2026-11-22 23:50:16.159237+00'),
	(69, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'kapija', 'qr_gps', false, 'outside_radius', 21.72, '2026-11-22 23:50:42.785613+00'),
	(70, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'kapija', 'qr_gps', false, 'outside_radius', 21.72, '2026-11-22 23:51:15.317961+00'),
	(71, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'kapija', 'qr_gps', true, NULL, 15.04, '2026-11-22 23:51:52.005043+00'),
	(72, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'tvrtko_park', 'qr_gps', true, NULL, 14.46, '2026-11-22 23:53:02.032539+00'),
	(73, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'tvrtko_park', 'qr_gps', false, 'already_completed', NULL, '2026-11-22 23:53:02.446689+00'),
	(74, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'salt_square', 'qr_gps', true, NULL, 3.61, '2026-11-23 19:32:31.670593+00'),
	(75, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'palancinkara', 'qr_gps', true, NULL, 4.98, '2026-11-23 20:02:55.487047+00'),
	(76, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'panonika', 'qr_gps', true, NULL, 19.55, '2026-11-23 20:06:03.079764+00'),
	(77, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'panonika', 'qr_gps', false, 'already_completed', NULL, '2026-11-23 20:06:03.750995+00'),
	(78, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'slapovi', 'qr_gps', true, NULL, 18.92, '2026-11-23 20:08:38.963513+00'),
	(79, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'slapovi', 'qr_gps', false, 'already_completed', NULL, '2026-11-23 20:08:39.713829+00'),
	(80, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'slana_banja', 'qr_gps', true, NULL, 18.53, '2026-11-23 20:10:59.715315+00'),
	(81, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'atelje_ismet', 'qr_gps', true, NULL, 14.18, '2026-11-23 20:17:45.119142+00'),
	(82, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'atelje_ismet', 'qr_gps', false, 'already_completed', NULL, '2026-11-23 20:17:45.786224+00'),
	(83, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 'bingo_city_centar', 'qr_gps', true, NULL, 14.74, '2026-11-23 20:22:22.704916+00'),
	(84, 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 'trg_slobode', 'qr_gps', true, NULL, 16.83, '2026-11-25 11:53:39.70025+00'),
	(85, 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 'trg_slobode', 'qr_gps', false, 'already_completed', NULL, '2026-11-25 11:53:40.576747+00'),
	(86, 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 'stara_cesma', 'qr_gps', true, NULL, 3.48, '2026-11-25 11:55:19.962206+00'),
	(87, 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 'stara_cesma', 'qr_gps', false, 'already_completed', NULL, '2026-11-25 11:55:20.724724+00'),
	(88, 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 'kapija', 'qr_gps', true, NULL, 9.78, '2026-11-25 11:56:42.464527+00'),
	(89, 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 'mesa_selimovic', 'qr_gps', true, NULL, 6.48, '2026-11-25 11:58:05.219998+00'),
	(90, 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 'tvrtko_park', 'qr_gps', true, NULL, 2.34, '2026-11-25 11:59:50.066868+00'),
	(91, 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 'tvrtko_park', 'qr_gps', false, 'already_completed', NULL, '2026-11-25 11:59:50.6466+00'),
	(92, 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 'palancinkara', 'qr_gps', true, NULL, 9.44, '2026-11-25 12:03:15.172135+00'),
	(93, 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 'salt_square', 'qr_gps', true, NULL, 7.51, '2026-11-25 12:04:28.698243+00'),
	(94, 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 'panonika', 'qr_gps', true, NULL, 13.74, '2026-11-25 12:08:01.062733+00'),
	(95, 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 'panonika', 'qr_gps', false, 'already_completed', NULL, '2026-11-25 12:08:01.836792+00'),
	(96, 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 'slapovi', 'qr_gps', true, NULL, 4.18, '2026-11-25 12:09:48.415205+00'),
	(97, 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 'slana_banja', 'qr_gps', true, NULL, 13.17, '2026-11-25 12:13:21.866758+00'),
	(98, 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 'atelje_ismet', 'qr_gps', true, NULL, 19.30, '2026-11-25 12:15:11.379678+00'),
	(99, 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 'bingo_city_centar', 'qr_gps', false, 'outside_radius', 23.18, '2026-11-25 12:18:42.943795+00'),
	(100, 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 'bingo_city_centar', 'qr_gps', true, NULL, 18.51, '2026-11-25 12:19:15.651295+00'),
	(101, '068a0049-3abf-46f6-8a96-d9348dba3d87', 'trg_slobode', 'qr_gps', true, NULL, 18.44, '2026-11-28 00:57:26.932554+00'),
	(102, '068a0049-3abf-46f6-8a96-d9348dba3d87', 'stara_cesma', 'qr_gps', true, NULL, 10.74, '2026-11-28 00:58:26.965211+00'),
	(103, '068a0049-3abf-46f6-8a96-d9348dba3d87', 'stara_cesma', 'qr_gps', false, 'already_completed', NULL, '2026-11-28 00:58:27.595903+00'),
	(104, '068a0049-3abf-46f6-8a96-d9348dba3d87', 'kapija', 'qr_gps', true, NULL, 8.64, '2026-11-28 01:00:05.312409+00'),
	(105, '068a0049-3abf-46f6-8a96-d9348dba3d87', 'kapija', 'qr_gps', false, 'already_completed', NULL, '2026-11-28 01:00:05.95635+00'),
	(106, '068a0049-3abf-46f6-8a96-d9348dba3d87', 'mesa_selimovic', 'qr_gps', true, NULL, 2.40, '2026-11-28 01:00:59.904021+00'),
	(107, '068a0049-3abf-46f6-8a96-d9348dba3d87', 'mesa_selimovic', 'qr_gps', false, 'already_completed', NULL, '2026-11-28 01:01:00.401667+00'),
	(108, '068a0049-3abf-46f6-8a96-d9348dba3d87', 'tvrtko_park', 'qr_gps', true, NULL, 2.93, '2026-11-28 01:05:45.536115+00'),
	(109, '068a0049-3abf-46f6-8a96-d9348dba3d87', 'palancinkara', 'qr_gps', true, NULL, 12.07, '2026-11-28 01:09:34.726266+00'),
	(110, '068a0049-3abf-46f6-8a96-d9348dba3d87', 'palancinkara', 'qr_gps', false, 'already_completed', NULL, '2026-11-28 01:09:35.202148+00'),
	(111, '068a0049-3abf-46f6-8a96-d9348dba3d87', 'salt_square', 'qr_gps', true, NULL, 13.12, '2026-11-28 01:10:18.913765+00'),
	(112, '068a0049-3abf-46f6-8a96-d9348dba3d87', 'panonika', 'qr_gps', true, NULL, 11.32, '2026-11-28 01:11:11.784356+00'),
	(113, '068a0049-3abf-46f6-8a96-d9348dba3d87', 'panonika', 'qr_gps', false, 'already_completed', NULL, '2026-11-28 01:11:12.346621+00'),
	(114, '068a0049-3abf-46f6-8a96-d9348dba3d87', 'slapovi', 'qr_gps', true, NULL, 1.48, '2026-11-28 01:12:03.635815+00'),
	(115, 'af2027ae-4d01-4d63-80cd-d953d117439f', 'trg_slobode', 'qr_gps', true, NULL, 11.77, '2026-11-30 11:43:10.974342+00'),
	(116, 'af2027ae-4d01-4d63-80cd-d953d117439f', 'stara_cesma', 'qr_gps', true, NULL, 7.74, '2026-11-30 11:43:41.627553+00'),
	(117, 'af2027ae-4d01-4d63-80cd-d953d117439f', 'kapija', 'qr_gps', true, NULL, 14.90, '2026-11-30 11:45:04.619868+00'),
	(118, 'af2027ae-4d01-4d63-80cd-d953d117439f', 'kapija', 'qr_gps', false, 'already_completed', NULL, '2026-11-30 11:45:05.053219+00'),
	(119, 'af2027ae-4d01-4d63-80cd-d953d117439f', 'mesa_selimovic', 'qr_gps', true, NULL, 7.01, '2026-11-30 11:46:23.892735+00'),
	(120, 'af2027ae-4d01-4d63-80cd-d953d117439f', 'mesa_selimovic', 'qr_gps', false, 'already_completed', NULL, '2026-11-30 11:46:24.370976+00'),
	(121, 'af2027ae-4d01-4d63-80cd-d953d117439f', 'tvrtko_park', 'qr_gps', true, NULL, 4.63, '2026-11-30 11:48:23.336977+00'),
	(122, 'af2027ae-4d01-4d63-80cd-d953d117439f', 'tvrtko_park', 'qr_gps', false, 'already_completed', NULL, '2026-11-30 11:48:23.787437+00'),
	(123, 'af2027ae-4d01-4d63-80cd-d953d117439f', 'palancinkara', 'qr_gps', true, NULL, 15.72, '2026-11-30 11:51:02.916112+00'),
	(124, 'af2027ae-4d01-4d63-80cd-d953d117439f', 'salt_square', 'qr_gps', true, NULL, 14.27, '2026-11-30 11:52:36.128372+00'),
	(125, 'af2027ae-4d01-4d63-80cd-d953d117439f', 'salt_square', 'qr_gps', false, 'already_completed', NULL, '2026-11-30 11:52:36.51311+00'),
	(126, 'af2027ae-4d01-4d63-80cd-d953d117439f', 'panonika', 'qr_gps', true, NULL, 17.79, '2026-11-30 11:54:15.391393+00'),
	(127, 'af2027ae-4d01-4d63-80cd-d953d117439f', 'panonika', 'qr_gps', false, 'already_completed', NULL, '2026-11-30 11:54:15.879307+00'),
	(128, 'af2027ae-4d01-4d63-80cd-d953d117439f', 'slapovi', 'qr_gps', true, NULL, 8.37, '2026-11-30 11:55:38.281441+00'),
	(129, 'af2027ae-4d01-4d63-80cd-d953d117439f', 'slapovi', 'qr_gps', false, 'already_completed', NULL, '2026-11-30 11:55:38.983816+00'),
	(130, 'af2027ae-4d01-4d63-80cd-d953d117439f', 'slana_banja', 'qr_gps', true, NULL, 13.78, '2026-11-30 11:56:48.606629+00'),
	(131, 'af2027ae-4d01-4d63-80cd-d953d117439f', 'atelje_ismet', 'qr_gps', true, NULL, 9.26, '2026-11-30 11:59:22.988986+00'),
	(132, 'af2027ae-4d01-4d63-80cd-d953d117439f', 'atelje_ismet', 'qr_gps', false, 'already_completed', NULL, '2026-11-30 11:59:23.463843+00'),
	(133, 'af2027ae-4d01-4d63-80cd-d953d117439f', 'bingo_city_centar', 'qr_gps', true, NULL, 9.79, '2026-11-30 12:02:54.886563+00'),
	(134, 'af2027ae-4d01-4d63-80cd-d953d117439f', 'bingo_city_centar', 'qr_gps', false, 'already_completed', NULL, '2026-11-30 12:02:55.456279+00'),
	(135, '068a0049-3abf-46f6-8a96-d9348dba3d87', 'slana_banja', 'qr_gps', true, NULL, 8.47, '2026-12-02 19:01:05.991058+00'),
	(136, '068a0049-3abf-46f6-8a96-d9348dba3d87', 'slana_banja', 'qr_gps', false, 'already_completed', NULL, '2026-12-02 19:01:06.683752+00'),
	(137, '068a0049-3abf-46f6-8a96-d9348dba3d87', 'atelje_ismet', 'qr_gps', false, 'outside_radius', 21.95, '2026-12-02 19:04:43.130835+00'),
	(138, '068a0049-3abf-46f6-8a96-d9348dba3d87', 'atelje_ismet', 'qr_gps', true, NULL, 15.60, '2026-12-02 19:05:16.858607+00'),
	(139, '068a0049-3abf-46f6-8a96-d9348dba3d87', 'bingo_city_centar', 'qr_gps', true, NULL, 7.90, '2026-12-02 19:08:44.40317+00'),
	(140, '6f5a1830-32bd-46c0-8658-20de2fc55d47', 'trg_slobode', 'qr_gps', false, 'outside_radius', 21.35, '2026-12-02 23:30:06.437695+00'),
	(141, '6f5a1830-32bd-46c0-8658-20de2fc55d47', 'trg_slobode', 'qr_gps', true, NULL, 16.76, '2026-12-02 23:30:49.567744+00'),
	(142, '6f5a1830-32bd-46c0-8658-20de2fc55d47', 'trg_slobode', 'qr_gps', false, 'already_completed', NULL, '2026-12-02 23:30:50.047563+00'),
	(143, '6f5a1830-32bd-46c0-8658-20de2fc55d47', 'stara_cesma', 'qr_gps', true, NULL, 15.86, '2026-12-02 23:31:24.011045+00'),
	(144, '6f5a1830-32bd-46c0-8658-20de2fc55d47', 'kapija', 'qr_gps', true, NULL, 15.09, '2026-12-02 23:31:59.582652+00'),
	(145, '6f5a1830-32bd-46c0-8658-20de2fc55d47', 'mesa_selimovic', 'qr_gps', true, NULL, 6.83, '2026-12-02 23:32:32.488688+00'),
	(146, '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 'trg_slobode', 'qr_gps', true, NULL, 13.36, '2026-12-03 22:30:02.476275+00'),
	(147, '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 'stara_cesma', 'qr_gps', true, NULL, 18.91, '2026-12-03 22:30:51.803969+00'),
	(148, '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 'kapija', 'qr_gps', false, 'outside_radius', 23.15, '2026-12-03 22:32:00.471658+00'),
	(149, '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 'kapija', 'qr_gps', true, NULL, 12.79, '2026-12-03 22:32:30.387675+00'),
	(150, '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 'mesa_selimovic', 'qr_gps', true, NULL, 8.25, '2026-12-03 22:33:12.1467+00'),
	(151, '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 'mesa_selimovic', 'qr_gps', false, 'already_completed', NULL, '2026-12-03 22:33:12.670563+00'),
	(152, '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 'tvrtko_park', 'qr_gps', true, NULL, 2.81, '2026-12-03 22:34:16.910027+00'),
	(153, '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 'palancinkara', 'qr_gps', true, NULL, 16.96, '2026-12-03 22:41:41.903543+00'),
	(154, '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 'palancinkara', 'qr_gps', false, 'already_completed', NULL, '2026-12-03 22:41:42.569606+00'),
	(155, '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 'salt_square', 'qr_gps', true, NULL, 8.69, '2026-12-03 22:42:38.317141+00'),
	(156, '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 'panonika', 'qr_gps', true, NULL, 19.66, '2026-12-04 00:42:12.132887+00'),
	(157, '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 'panonika', 'qr_gps', false, 'already_completed', NULL, '2026-12-04 00:42:12.880118+00'),
	(158, '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 'slapovi', 'qr_gps', true, NULL, 6.84, '2026-12-04 00:42:54.315895+00'),
	(159, '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 'slana_banja', 'qr_gps', true, NULL, 11.28, '2026-12-04 00:43:46.875912+00'),
	(160, '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 'atelje_ismet', 'qr_gps', true, NULL, 10.08, '2026-12-04 00:45:08.286321+00'),
	(161, 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', 'trg_slobode', 'qr_gps', true, NULL, 18.48, '2026-12-08 22:11:42.734555+00'),
	(162, 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', 'trg_slobode', 'qr_gps', false, 'already_completed', NULL, '2026-12-08 22:11:43.598358+00'),
	(163, 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', 'stara_cesma', 'qr_gps', true, NULL, 14.58, '2026-12-08 22:12:26.176317+00'),
	(164, 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', 'stara_cesma', 'qr_gps', false, 'already_completed', NULL, '2026-12-08 22:12:26.724216+00'),
	(165, 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', 'kapija', 'qr_gps', true, NULL, 6.11, '2026-12-08 22:13:12.914907+00'),
	(166, 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', 'kapija', 'qr_gps', false, 'already_completed', NULL, '2026-12-08 22:13:13.787461+00'),
	(167, 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', 'mesa_selimovic', 'qr_gps', true, NULL, 9.50, '2026-12-08 22:14:12.054031+00'),
	(168, 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', 'mesa_selimovic', 'qr_gps', false, 'already_completed', NULL, '2026-12-08 22:14:12.808305+00'),
	(169, 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', 'tvrtko_park', 'qr_gps', true, NULL, 10.97, '2026-12-08 22:22:36.060128+00'),
	(170, 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', 'palancinkara', 'qr_gps', true, NULL, 9.42, '2026-12-08 22:28:24.107093+00'),
	(171, 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', 'palancinkara', 'qr_gps', false, 'already_completed', NULL, '2026-12-08 22:28:24.797934+00'),
	(172, 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', 'salt_square', 'qr_gps', true, NULL, 6.85, '2026-12-08 22:30:18.076859+00'),
	(173, 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', 'salt_square', 'qr_gps', false, 'already_completed', NULL, '2026-12-08 22:30:18.724053+00'),
	(178, '61e340cd-fbd6-4b92-94b5-65306d50d582', 'trg_slobode', 'qr_gps', false, 'gps_required', NULL, '2026-12-09 21:07:23.620896+00'),
	(182, '34f9789e-3ec4-47c3-b292-4aff61090290', 'trg_slobode', 'qr_gps', false, 'outside_radius', 23.93, '2026-12-09 21:23:47.717199+00');


--
-- Data for Name: xp_transactions; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO "public"."xp_transactions" ("id", "user_id", "amount", "reason", "quest_id", "phase", "idempotency_key", "description", "created_at") OVERRIDING SYSTEM VALUE VALUES
	(1, 'ac44c261-143a-48ca-a7ad-bd9de9ced4e8', 100, 'quest_completion', 'trg_slobode', NULL, 'quest:ac44c261-143a-48ca-a7ad-bd9de9ced4e8:trg_slobode', 'Quest completed: trg_slobode', '2026-11-21 13:08:40.928179+00'),
	(2, 'ac44c261-143a-48ca-a7ad-bd9de9ced4e8', 100, 'quest_completion', 'stara_cesma', NULL, 'quest:ac44c261-143a-48ca-a7ad-bd9de9ced4e8:stara_cesma', 'Quest completed: stara_cesma', '2026-11-21 13:08:41.297284+00'),
	(3, '168d2b8e-e783-4542-96f4-981937fb0b7f', 100, 'quest_completion', 'kapija', NULL, 'quest:168d2b8e-e783-4542-96f4-981937fb0b7f:kapija', 'Quest completed: kapija', '2026-11-21 13:09:32.17524+00'),
	(4, 'c0110ad4-f68d-430b-b1c0-42f9aaf51182', 100, 'quest_completion', 'mesa_selimovic', NULL, 'quest:c0110ad4-f68d-430b-b1c0-42f9aaf51182:mesa_selimovic', 'Quest completed: mesa_selimovic', '2026-11-21 13:09:58.612789+00'),
	(5, '3e461745-badf-48e7-a780-89c2bdd5e75d', 100, 'quest_completion', 'tvrtko_park', NULL, 'quest:3e461745-badf-48e7-a780-89c2bdd5e75d:tvrtko_park', 'Quest completed: tvrtko_park', '2026-11-21 13:10:27.187982+00'),
	(6, 'ca34e91d-96c0-473e-be36-d2d43e345951', 100, 'quest_completion', 'salt_square', NULL, 'quest:ca34e91d-96c0-473e-be36-d2d43e345951:salt_square', 'Quest completed: salt_square', '2026-11-21 13:11:11.573783+00'),
	(7, '61c1ec17-f88a-40b9-9bbf-be49f547d30d', 100, 'quest_completion', 'mesa_selimovic', NULL, 'quest:61c1ec17-f88a-40b9-9bbf-be49f547d30d:mesa_selimovic', 'Quest completed: mesa_selimovic', '2026-11-22 00:39:25.013754+00'),
	(8, '61c1ec17-f88a-40b9-9bbf-be49f547d30d', 100, 'quest_completion', 'kapija', NULL, 'quest:61c1ec17-f88a-40b9-9bbf-be49f547d30d:kapija', 'Quest completed: kapija', '2026-11-22 00:41:15.88868+00'),
	(9, '61c1ec17-f88a-40b9-9bbf-be49f547d30d', 100, 'quest_completion', 'stara_cesma', NULL, 'quest:61c1ec17-f88a-40b9-9bbf-be49f547d30d:stara_cesma', 'Quest completed: stara_cesma', '2026-11-22 00:42:04.353572+00'),
	(10, '61c1ec17-f88a-40b9-9bbf-be49f547d30d', 100, 'quest_completion', 'trg_slobode', NULL, 'quest:61c1ec17-f88a-40b9-9bbf-be49f547d30d:trg_slobode', 'Quest completed: trg_slobode', '2026-11-22 00:43:17.870358+00'),
	(11, '61c1ec17-f88a-40b9-9bbf-be49f547d30d', 150, 'phase_bonus', NULL, 1, 'phase:61c1ec17-f88a-40b9-9bbf-be49f547d30d:1', 'Phase 1 completed bonus', '2026-11-22 00:43:17.870358+00'),
	(12, '61c1ec17-f88a-40b9-9bbf-be49f547d30d', 100, 'quest_completion', 'tvrtko_park', NULL, 'quest:61c1ec17-f88a-40b9-9bbf-be49f547d30d:tvrtko_park', 'Quest completed: tvrtko_park', '2026-11-22 00:45:25.712095+00'),
	(13, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 100, 'quest_completion', 'mesa_selimovic', NULL, 'quest:ec7e5a75-d26d-4972-997f-0835ff57af62:mesa_selimovic', 'Quest completed: mesa_selimovic', '2026-11-22 23:46:57.43983+00'),
	(14, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 100, 'quest_completion', 'trg_slobode', NULL, 'quest:ec7e5a75-d26d-4972-997f-0835ff57af62:trg_slobode', 'Quest completed: trg_slobode', '2026-11-22 23:48:26.661423+00'),
	(15, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 100, 'quest_completion', 'stara_cesma', NULL, 'quest:ec7e5a75-d26d-4972-997f-0835ff57af62:stara_cesma', 'Quest completed: stara_cesma', '2026-11-22 23:49:18.709998+00'),
	(16, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 100, 'quest_completion', 'kapija', NULL, 'quest:ec7e5a75-d26d-4972-997f-0835ff57af62:kapija', 'Quest completed: kapija', '2026-11-22 23:51:52.005043+00'),
	(17, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 150, 'phase_bonus', NULL, 1, 'phase:ec7e5a75-d26d-4972-997f-0835ff57af62:1', 'Phase 1 completed bonus', '2026-11-22 23:51:52.005043+00'),
	(18, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 100, 'quest_completion', 'tvrtko_park', NULL, 'quest:ec7e5a75-d26d-4972-997f-0835ff57af62:tvrtko_park', 'Quest completed: tvrtko_park', '2026-11-22 23:53:02.032539+00'),
	(19, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 100, 'quest_completion', 'salt_square', NULL, 'quest:ec7e5a75-d26d-4972-997f-0835ff57af62:salt_square', 'Quest completed: salt_square', '2026-11-23 19:32:31.670593+00'),
	(20, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 100, 'quest_completion', 'palancinkara', NULL, 'quest:ec7e5a75-d26d-4972-997f-0835ff57af62:palancinkara', 'Quest completed: palancinkara', '2026-11-23 20:02:55.487047+00'),
	(21, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 200, 'phase_bonus', NULL, 2, 'phase:ec7e5a75-d26d-4972-997f-0835ff57af62:2', 'Phase 2 completed bonus', '2026-11-23 20:02:55.487047+00'),
	(22, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 100, 'quest_completion', 'panonika', NULL, 'quest:ec7e5a75-d26d-4972-997f-0835ff57af62:panonika', 'Quest completed: panonika', '2026-11-23 20:06:03.079764+00'),
	(23, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 100, 'quest_completion', 'slapovi', NULL, 'quest:ec7e5a75-d26d-4972-997f-0835ff57af62:slapovi', 'Quest completed: slapovi', '2026-11-23 20:08:38.963513+00'),
	(24, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 100, 'quest_completion', 'slana_banja', NULL, 'quest:ec7e5a75-d26d-4972-997f-0835ff57af62:slana_banja', 'Quest completed: slana_banja', '2026-11-23 20:10:59.715315+00'),
	(25, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 100, 'quest_completion', 'atelje_ismet', NULL, 'quest:ec7e5a75-d26d-4972-997f-0835ff57af62:atelje_ismet', 'Quest completed: atelje_ismet', '2026-11-23 20:17:45.119142+00'),
	(26, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 250, 'phase_bonus', NULL, 3, 'phase:ec7e5a75-d26d-4972-997f-0835ff57af62:3', 'Phase 3 completed bonus', '2026-11-23 20:17:45.119142+00'),
	(27, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 100, 'quest_completion', 'bingo_city_centar', NULL, 'quest:ec7e5a75-d26d-4972-997f-0835ff57af62:bingo_city_centar', 'Quest completed: bingo_city_centar', '2026-11-23 20:22:22.704916+00'),
	(28, 'ec7e5a75-d26d-4972-997f-0835ff57af62', 500, 'phase_bonus', NULL, 4, 'phase:ec7e5a75-d26d-4972-997f-0835ff57af62:4', 'Grand finale bonus', '2026-11-23 20:22:22.704916+00'),
	(29, 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 100, 'quest_completion', 'trg_slobode', NULL, 'quest:ca6315c7-6da3-4916-a8e1-fe8e65fd54be:trg_slobode', 'Quest completed: trg_slobode', '2026-11-25 11:53:39.70025+00'),
	(30, 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 100, 'quest_completion', 'stara_cesma', NULL, 'quest:ca6315c7-6da3-4916-a8e1-fe8e65fd54be:stara_cesma', 'Quest completed: stara_cesma', '2026-11-25 11:55:19.962206+00'),
	(31, 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 100, 'quest_completion', 'kapija', NULL, 'quest:ca6315c7-6da3-4916-a8e1-fe8e65fd54be:kapija', 'Quest completed: kapija', '2026-11-25 11:56:42.464527+00'),
	(32, 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 100, 'quest_completion', 'mesa_selimovic', NULL, 'quest:ca6315c7-6da3-4916-a8e1-fe8e65fd54be:mesa_selimovic', 'Quest completed: mesa_selimovic', '2026-11-25 11:58:05.219998+00'),
	(33, 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 150, 'phase_bonus', NULL, 1, 'phase:ca6315c7-6da3-4916-a8e1-fe8e65fd54be:1', 'Phase 1 completed bonus', '2026-11-25 11:58:05.219998+00'),
	(34, 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 100, 'quest_completion', 'tvrtko_park', NULL, 'quest:ca6315c7-6da3-4916-a8e1-fe8e65fd54be:tvrtko_park', 'Quest completed: tvrtko_park', '2026-11-25 11:59:50.066868+00'),
	(35, 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 100, 'quest_completion', 'palancinkara', NULL, 'quest:ca6315c7-6da3-4916-a8e1-fe8e65fd54be:palancinkara', 'Quest completed: palancinkara', '2026-11-25 12:03:15.172135+00'),
	(36, 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 100, 'quest_completion', 'salt_square', NULL, 'quest:ca6315c7-6da3-4916-a8e1-fe8e65fd54be:salt_square', 'Quest completed: salt_square', '2026-11-25 12:04:28.698243+00'),
	(37, 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 200, 'phase_bonus', NULL, 2, 'phase:ca6315c7-6da3-4916-a8e1-fe8e65fd54be:2', 'Phase 2 completed bonus', '2026-11-25 12:04:28.698243+00'),
	(38, 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 100, 'quest_completion', 'panonika', NULL, 'quest:ca6315c7-6da3-4916-a8e1-fe8e65fd54be:panonika', 'Quest completed: panonika', '2026-11-25 12:08:01.062733+00'),
	(39, 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 100, 'quest_completion', 'slapovi', NULL, 'quest:ca6315c7-6da3-4916-a8e1-fe8e65fd54be:slapovi', 'Quest completed: slapovi', '2026-11-25 12:09:48.415205+00'),
	(40, 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 100, 'quest_completion', 'slana_banja', NULL, 'quest:ca6315c7-6da3-4916-a8e1-fe8e65fd54be:slana_banja', 'Quest completed: slana_banja', '2026-11-25 12:13:21.866758+00'),
	(41, 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 100, 'quest_completion', 'atelje_ismet', NULL, 'quest:ca6315c7-6da3-4916-a8e1-fe8e65fd54be:atelje_ismet', 'Quest completed: atelje_ismet', '2026-11-25 12:15:11.379678+00'),
	(42, 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 250, 'phase_bonus', NULL, 3, 'phase:ca6315c7-6da3-4916-a8e1-fe8e65fd54be:3', 'Phase 3 completed bonus', '2026-11-25 12:15:11.379678+00'),
	(43, 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 100, 'quest_completion', 'bingo_city_centar', NULL, 'quest:ca6315c7-6da3-4916-a8e1-fe8e65fd54be:bingo_city_centar', 'Quest completed: bingo_city_centar', '2026-11-25 12:19:15.651295+00'),
	(44, 'ca6315c7-6da3-4916-a8e1-fe8e65fd54be', 500, 'phase_bonus', NULL, 4, 'phase:ca6315c7-6da3-4916-a8e1-fe8e65fd54be:4', 'Grand finale bonus', '2026-11-25 12:19:15.651295+00'),
	(45, '068a0049-3abf-46f6-8a96-d9348dba3d87', 100, 'quest_completion', 'trg_slobode', NULL, 'quest:068a0049-3abf-46f6-8a96-d9348dba3d87:trg_slobode', 'Quest completed: trg_slobode', '2026-11-28 00:57:26.932554+00'),
	(46, '068a0049-3abf-46f6-8a96-d9348dba3d87', 100, 'quest_completion', 'stara_cesma', NULL, 'quest:068a0049-3abf-46f6-8a96-d9348dba3d87:stara_cesma', 'Quest completed: stara_cesma', '2026-11-28 00:58:26.965211+00'),
	(47, '068a0049-3abf-46f6-8a96-d9348dba3d87', 100, 'quest_completion', 'kapija', NULL, 'quest:068a0049-3abf-46f6-8a96-d9348dba3d87:kapija', 'Quest completed: kapija', '2026-11-28 01:00:05.312409+00'),
	(48, '068a0049-3abf-46f6-8a96-d9348dba3d87', 100, 'quest_completion', 'mesa_selimovic', NULL, 'quest:068a0049-3abf-46f6-8a96-d9348dba3d87:mesa_selimovic', 'Quest completed: mesa_selimovic', '2026-11-28 01:00:59.904021+00'),
	(49, '068a0049-3abf-46f6-8a96-d9348dba3d87', 150, 'phase_bonus', NULL, 1, 'phase:068a0049-3abf-46f6-8a96-d9348dba3d87:1', 'Phase 1 completed bonus', '2026-11-28 01:00:59.904021+00'),
	(50, '068a0049-3abf-46f6-8a96-d9348dba3d87', 100, 'quest_completion', 'tvrtko_park', NULL, 'quest:068a0049-3abf-46f6-8a96-d9348dba3d87:tvrtko_park', 'Quest completed: tvrtko_park', '2026-11-28 01:05:45.536115+00'),
	(51, '068a0049-3abf-46f6-8a96-d9348dba3d87', 100, 'quest_completion', 'palancinkara', NULL, 'quest:068a0049-3abf-46f6-8a96-d9348dba3d87:palancinkara', 'Quest completed: palancinkara', '2026-11-28 01:09:34.726266+00'),
	(52, '068a0049-3abf-46f6-8a96-d9348dba3d87', 100, 'quest_completion', 'salt_square', NULL, 'quest:068a0049-3abf-46f6-8a96-d9348dba3d87:salt_square', 'Quest completed: salt_square', '2026-11-28 01:10:18.913765+00'),
	(53, '068a0049-3abf-46f6-8a96-d9348dba3d87', 200, 'phase_bonus', NULL, 2, 'phase:068a0049-3abf-46f6-8a96-d9348dba3d87:2', 'Phase 2 completed bonus', '2026-11-28 01:10:18.913765+00'),
	(54, '068a0049-3abf-46f6-8a96-d9348dba3d87', 100, 'quest_completion', 'panonika', NULL, 'quest:068a0049-3abf-46f6-8a96-d9348dba3d87:panonika', 'Quest completed: panonika', '2026-11-28 01:11:11.784356+00'),
	(55, '068a0049-3abf-46f6-8a96-d9348dba3d87', 100, 'quest_completion', 'slapovi', NULL, 'quest:068a0049-3abf-46f6-8a96-d9348dba3d87:slapovi', 'Quest completed: slapovi', '2026-11-28 01:12:03.635815+00'),
	(56, 'af2027ae-4d01-4d63-80cd-d953d117439f', 100, 'quest_completion', 'trg_slobode', NULL, 'quest:af2027ae-4d01-4d63-80cd-d953d117439f:trg_slobode', 'Quest completed: trg_slobode', '2026-11-30 11:43:10.974342+00'),
	(57, 'af2027ae-4d01-4d63-80cd-d953d117439f', 100, 'quest_completion', 'stara_cesma', NULL, 'quest:af2027ae-4d01-4d63-80cd-d953d117439f:stara_cesma', 'Quest completed: stara_cesma', '2026-11-30 11:43:41.627553+00'),
	(58, 'af2027ae-4d01-4d63-80cd-d953d117439f', 100, 'quest_completion', 'kapija', NULL, 'quest:af2027ae-4d01-4d63-80cd-d953d117439f:kapija', 'Quest completed: kapija', '2026-11-30 11:45:04.619868+00'),
	(59, 'af2027ae-4d01-4d63-80cd-d953d117439f', 100, 'quest_completion', 'mesa_selimovic', NULL, 'quest:af2027ae-4d01-4d63-80cd-d953d117439f:mesa_selimovic', 'Quest completed: mesa_selimovic', '2026-11-30 11:46:23.892735+00'),
	(60, 'af2027ae-4d01-4d63-80cd-d953d117439f', 150, 'phase_bonus', NULL, 1, 'phase:af2027ae-4d01-4d63-80cd-d953d117439f:1', 'Phase 1 completed bonus', '2026-11-30 11:46:23.892735+00'),
	(61, 'af2027ae-4d01-4d63-80cd-d953d117439f', 100, 'quest_completion', 'tvrtko_park', NULL, 'quest:af2027ae-4d01-4d63-80cd-d953d117439f:tvrtko_park', 'Quest completed: tvrtko_park', '2026-11-30 11:48:23.336977+00'),
	(62, 'af2027ae-4d01-4d63-80cd-d953d117439f', 100, 'quest_completion', 'palancinkara', NULL, 'quest:af2027ae-4d01-4d63-80cd-d953d117439f:palancinkara', 'Quest completed: palancinkara', '2026-11-30 11:51:02.916112+00'),
	(63, 'af2027ae-4d01-4d63-80cd-d953d117439f', 100, 'quest_completion', 'salt_square', NULL, 'quest:af2027ae-4d01-4d63-80cd-d953d117439f:salt_square', 'Quest completed: salt_square', '2026-11-30 11:52:36.128372+00'),
	(64, 'af2027ae-4d01-4d63-80cd-d953d117439f', 200, 'phase_bonus', NULL, 2, 'phase:af2027ae-4d01-4d63-80cd-d953d117439f:2', 'Phase 2 completed bonus', '2026-11-30 11:52:36.128372+00'),
	(65, 'af2027ae-4d01-4d63-80cd-d953d117439f', 100, 'quest_completion', 'panonika', NULL, 'quest:af2027ae-4d01-4d63-80cd-d953d117439f:panonika', 'Quest completed: panonika', '2026-11-30 11:54:15.391393+00'),
	(66, 'af2027ae-4d01-4d63-80cd-d953d117439f', 100, 'quest_completion', 'slapovi', NULL, 'quest:af2027ae-4d01-4d63-80cd-d953d117439f:slapovi', 'Quest completed: slapovi', '2026-11-30 11:55:38.281441+00'),
	(67, 'af2027ae-4d01-4d63-80cd-d953d117439f', 100, 'quest_completion', 'slana_banja', NULL, 'quest:af2027ae-4d01-4d63-80cd-d953d117439f:slana_banja', 'Quest completed: slana_banja', '2026-11-30 11:56:48.606629+00'),
	(68, 'af2027ae-4d01-4d63-80cd-d953d117439f', 100, 'quest_completion', 'atelje_ismet', NULL, 'quest:af2027ae-4d01-4d63-80cd-d953d117439f:atelje_ismet', 'Quest completed: atelje_ismet', '2026-11-30 11:59:22.988986+00'),
	(69, 'af2027ae-4d01-4d63-80cd-d953d117439f', 250, 'phase_bonus', NULL, 3, 'phase:af2027ae-4d01-4d63-80cd-d953d117439f:3', 'Phase 3 completed bonus', '2026-11-30 11:59:22.988986+00'),
	(70, 'af2027ae-4d01-4d63-80cd-d953d117439f', 100, 'quest_completion', 'bingo_city_centar', NULL, 'quest:af2027ae-4d01-4d63-80cd-d953d117439f:bingo_city_centar', 'Quest completed: bingo_city_centar', '2026-11-30 12:02:54.886563+00'),
	(71, 'af2027ae-4d01-4d63-80cd-d953d117439f', 500, 'phase_bonus', NULL, 4, 'phase:af2027ae-4d01-4d63-80cd-d953d117439f:4', 'Grand finale bonus', '2026-11-30 12:02:54.886563+00'),
	(72, '068a0049-3abf-46f6-8a96-d9348dba3d87', 100, 'quest_completion', 'slana_banja', NULL, 'quest:068a0049-3abf-46f6-8a96-d9348dba3d87:slana_banja', 'Quest completed: slana_banja', '2026-12-02 19:01:05.991058+00'),
	(73, '068a0049-3abf-46f6-8a96-d9348dba3d87', 100, 'quest_completion', 'atelje_ismet', NULL, 'quest:068a0049-3abf-46f6-8a96-d9348dba3d87:atelje_ismet', 'Quest completed: atelje_ismet', '2026-12-02 19:05:16.858607+00'),
	(74, '068a0049-3abf-46f6-8a96-d9348dba3d87', 250, 'phase_bonus', NULL, 3, 'phase:068a0049-3abf-46f6-8a96-d9348dba3d87:3', 'Phase 3 completed bonus', '2026-12-02 19:05:16.858607+00'),
	(75, '068a0049-3abf-46f6-8a96-d9348dba3d87', 100, 'quest_completion', 'bingo_city_centar', NULL, 'quest:068a0049-3abf-46f6-8a96-d9348dba3d87:bingo_city_centar', 'Quest completed: bingo_city_centar', '2026-12-02 19:08:44.40317+00'),
	(76, '068a0049-3abf-46f6-8a96-d9348dba3d87', 500, 'phase_bonus', NULL, 4, 'phase:068a0049-3abf-46f6-8a96-d9348dba3d87:4', 'Grand finale bonus', '2026-12-02 19:08:44.40317+00'),
	(77, '6f5a1830-32bd-46c0-8658-20de2fc55d47', 100, 'quest_completion', 'trg_slobode', NULL, 'quest:6f5a1830-32bd-46c0-8658-20de2fc55d47:trg_slobode', 'Quest completed: trg_slobode', '2026-12-02 23:30:49.567744+00'),
	(78, '6f5a1830-32bd-46c0-8658-20de2fc55d47', 100, 'quest_completion', 'stara_cesma', NULL, 'quest:6f5a1830-32bd-46c0-8658-20de2fc55d47:stara_cesma', 'Quest completed: stara_cesma', '2026-12-02 23:31:24.011045+00'),
	(79, '6f5a1830-32bd-46c0-8658-20de2fc55d47', 100, 'quest_completion', 'kapija', NULL, 'quest:6f5a1830-32bd-46c0-8658-20de2fc55d47:kapija', 'Quest completed: kapija', '2026-12-02 23:31:59.582652+00'),
	(80, '6f5a1830-32bd-46c0-8658-20de2fc55d47', 100, 'quest_completion', 'mesa_selimovic', NULL, 'quest:6f5a1830-32bd-46c0-8658-20de2fc55d47:mesa_selimovic', 'Quest completed: mesa_selimovic', '2026-12-02 23:32:32.488688+00'),
	(81, '6f5a1830-32bd-46c0-8658-20de2fc55d47', 150, 'phase_bonus', NULL, 1, 'phase:6f5a1830-32bd-46c0-8658-20de2fc55d47:1', 'Phase 1 completed bonus', '2026-12-02 23:32:32.488688+00'),
	(82, '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 100, 'quest_completion', 'trg_slobode', NULL, 'quest:3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b:trg_slobode', 'Quest completed: trg_slobode', '2026-12-03 22:30:02.476275+00'),
	(83, '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 100, 'quest_completion', 'stara_cesma', NULL, 'quest:3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b:stara_cesma', 'Quest completed: stara_cesma', '2026-12-03 22:30:51.803969+00'),
	(84, '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 100, 'quest_completion', 'kapija', NULL, 'quest:3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b:kapija', 'Quest completed: kapija', '2026-12-03 22:32:30.387675+00'),
	(85, '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 100, 'quest_completion', 'mesa_selimovic', NULL, 'quest:3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b:mesa_selimovic', 'Quest completed: mesa_selimovic', '2026-12-03 22:33:12.1467+00'),
	(86, '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 150, 'phase_bonus', NULL, 1, 'phase:3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b:1', 'Phase 1 completed bonus', '2026-12-03 22:33:12.1467+00'),
	(87, '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 100, 'quest_completion', 'tvrtko_park', NULL, 'quest:3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b:tvrtko_park', 'Quest completed: tvrtko_park', '2026-12-03 22:34:16.910027+00'),
	(88, '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 100, 'quest_completion', 'palancinkara', NULL, 'quest:3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b:palancinkara', 'Quest completed: palancinkara', '2026-12-03 22:41:41.903543+00'),
	(89, '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 100, 'quest_completion', 'salt_square', NULL, 'quest:3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b:salt_square', 'Quest completed: salt_square', '2026-12-03 22:42:38.317141+00'),
	(90, '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 200, 'phase_bonus', NULL, 2, 'phase:3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b:2', 'Phase 2 completed bonus', '2026-12-03 22:42:38.317141+00'),
	(91, '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 100, 'quest_completion', 'panonika', NULL, 'quest:3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b:panonika', 'Quest completed: panonika', '2026-12-04 00:42:12.132887+00'),
	(92, '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 100, 'quest_completion', 'slapovi', NULL, 'quest:3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b:slapovi', 'Quest completed: slapovi', '2026-12-04 00:42:54.315895+00'),
	(93, '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 100, 'quest_completion', 'slana_banja', NULL, 'quest:3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b:slana_banja', 'Quest completed: slana_banja', '2026-12-04 00:43:46.875912+00'),
	(94, '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 100, 'quest_completion', 'atelje_ismet', NULL, 'quest:3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b:atelje_ismet', 'Quest completed: atelje_ismet', '2026-12-04 00:45:08.286321+00'),
	(95, '3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b', 250, 'phase_bonus', NULL, 3, 'phase:3e53cb17-5d4f-4ad9-b0f8-abfd52d3d15b:3', 'Phase 3 completed bonus', '2026-12-04 00:45:08.286321+00'),
	(96, 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', 100, 'quest_completion', 'trg_slobode', NULL, 'quest:e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46:trg_slobode', 'Quest completed: trg_slobode', '2026-12-08 22:11:42.734555+00'),
	(97, 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', 100, 'quest_completion', 'stara_cesma', NULL, 'quest:e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46:stara_cesma', 'Quest completed: stara_cesma', '2026-12-08 22:12:26.176317+00'),
	(98, 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', 100, 'quest_completion', 'kapija', NULL, 'quest:e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46:kapija', 'Quest completed: kapija', '2026-12-08 22:13:12.914907+00'),
	(99, 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', 100, 'quest_completion', 'mesa_selimovic', NULL, 'quest:e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46:mesa_selimovic', 'Quest completed: mesa_selimovic', '2026-12-08 22:14:12.054031+00'),
	(100, 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', 150, 'phase_bonus', NULL, 1, 'phase:e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46:1', 'Phase 1 completed bonus', '2026-12-08 22:14:12.054031+00'),
	(101, 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', 100, 'quest_completion', 'tvrtko_park', NULL, 'quest:e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46:tvrtko_park', 'Quest completed: tvrtko_park', '2026-12-08 22:22:36.060128+00'),
	(102, 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', 100, 'quest_completion', 'palancinkara', NULL, 'quest:e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46:palancinkara', 'Quest completed: palancinkara', '2026-12-08 22:28:24.107093+00'),
	(103, 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', 100, 'quest_completion', 'salt_square', NULL, 'quest:e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46:salt_square', 'Quest completed: salt_square', '2026-12-08 22:30:18.076859+00'),
	(104, 'e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46', 200, 'phase_bonus', NULL, 2, 'phase:e5ef5a2f-ad3e-42d7-a09d-f8fa04593d46:2', 'Phase 2 completed bonus', '2026-12-08 22:30:18.076859+00');


--
-- Data for Name: buckets; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--

INSERT INTO "storage"."buckets" ("id", "name", "owner", "created_at", "updated_at", "public", "avif_autodetection", "file_size_limit", "allowed_mime_types", "owner_id", "type", "versioning_status", "lifecycle_configuration", "lifecycle_configuration_generation") VALUES
	('Audio Mp3', 'Audio Mp3', NULL, '2026-10-20 09:38:55.144392+00', '2026-10-20 09:38:55.144392+00', true, false, NULL, NULL, NULL, 'STANDARD', 'DISABLED', NULL, NULL);


--
-- Data for Name: bucket_lifecycle_states; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--



--
-- Data for Name: buckets_analytics; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--



--
-- Data for Name: buckets_vectors; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--



--
-- Data for Name: lifecycle_abandoned_artifacts; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--



--
-- Data for Name: objects; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--

INSERT INTO "storage"."objects" ("id", "bucket_id", "name", "owner", "created_at", "updated_at", "last_accessed_at", "metadata", "version", "owner_id", "user_metadata", "archived_at", "is_delete_marker", "is_versioned") VALUES
	('4ef79636-fde9-45d4-b0c5-b03292077601', 'Audio Mp3', 'bingocitycentar.mp3', NULL, '2026-10-20 09:44:19.8583+00', '2026-10-20 09:44:19.8583+00', '2026-10-20 09:44:19.8583+00', '{"eTag": "\"d7cfafa492692765b9bd0c20c19b1df3-1\"", "size": 207360, "mimetype": "audio/mpeg", "cacheControl": "max-age=3600", "lastModified": "2026-10-20T09:44:20.000Z", "contentLength": 207360, "httpStatusCode": 200}', 'fe1cf9a3-dd94-4594-b609-7a3762c0a9e9', NULL, NULL, NULL, false, false),
	('03f11c51-207d-4385-ac0c-3f3d1a91d7d6', 'Audio Mp3', 'Atelier.mp3', NULL, '2026-10-20 09:44:20.001463+00', '2026-10-20 09:44:20.001463+00', '2026-10-20 09:44:20.001463+00', '{"eTag": "\"e8f093652bacd71035770996970f464d-1\"", "size": 63452, "mimetype": "audio/mpeg", "cacheControl": "max-age=3600", "lastModified": "2026-10-20T09:44:20.000Z", "contentLength": 63452, "httpStatusCode": 200}', '9952f5a7-a2a3-4c2e-81f2-82c03fa33452', NULL, NULL, NULL, false, false),
	('20a6549d-c1a0-4c87-8dec-93fc1b5efd86', 'Audio Mp3', 'FreedomSquare.mp3', NULL, '2026-10-20 09:44:20.639442+00', '2026-10-20 09:44:20.639442+00', '2026-10-20 09:44:20.639442+00', '{"eTag": "\"7bf797d0defc917f72cafb180007491b-1\"", "size": 584685, "mimetype": "audio/mpeg", "cacheControl": "max-age=3600", "lastModified": "2026-10-20T09:44:20.000Z", "contentLength": 584685, "httpStatusCode": 200}', '56fc72ca-6283-41fc-8dce-d4b3059eec0c', NULL, NULL, NULL, false, false),
	('560df258-8e8b-4a97-9323-64a516a2c6b5', 'Audio Mp3', 'CityGuideEN.mp3', NULL, '2026-10-20 09:44:22.088969+00', '2026-10-20 09:44:22.088969+00', '2026-10-20 09:44:22.088969+00', '{"eTag": "\"f56647a2f66ce143bdabfb8b5d0bce2b-1\"", "size": 954717, "mimetype": "audio/mpeg", "cacheControl": "max-age=3600", "lastModified": "2026-10-20T09:44:20.000Z", "contentLength": 954717, "httpStatusCode": 200}', '006149b4-e530-4597-9bde-9612c5346edd', NULL, NULL, NULL, false, false),
	('cbd21699-8d58-4f5c-870b-19911b73feed', 'Audio Mp3', 'HistoryEN.mp3', NULL, '2026-10-20 09:44:22.454249+00', '2026-10-20 09:44:22.454249+00', '2026-10-20 09:44:22.454249+00', '{"eTag": "\"f8d1b3d5add34603022055abf7ff50b0-1\"", "size": 1237019, "mimetype": "audio/mpeg", "cacheControl": "max-age=3600", "lastModified": "2026-10-20T09:44:20.000Z", "contentLength": 1237019, "httpStatusCode": 200}', '4c66c4a4-4334-4459-af74-0c641909e612', NULL, NULL, NULL, false, false),
	('48bcc7d4-2b5d-4cad-9b08-a55811354ac0', 'Audio Mp3', 'HistoryBA.mp3', NULL, '2026-10-20 09:44:22.457317+00', '2026-10-20 09:44:22.457317+00', '2026-10-20 09:44:22.457317+00', '{"eTag": "\"7c3e534f7701e32bfe27e58ba627ceed-1\"", "size": 1083419, "mimetype": "audio/mpeg", "cacheControl": "max-age=3600", "lastModified": "2026-10-20T09:44:20.000Z", "contentLength": 1083419, "httpStatusCode": 200}', 'dad1971d-e5a4-4e08-8620-0a510da7c9dc', NULL, NULL, NULL, false, false),
	('25dc2981-8c07-4c18-a220-696e3eadee72', 'Audio Mp3', 'HistoryDE.mp3', NULL, '2026-10-20 09:44:22.768844+00', '2026-10-20 09:44:22.768844+00', '2026-10-20 09:44:22.768844+00', '{"eTag": "\"e71d95813d4724e4fa0bae81e2faa087-1\"", "size": 1310058, "mimetype": "audio/mpeg", "cacheControl": "max-age=3600", "lastModified": "2026-10-20T09:44:20.000Z", "contentLength": 1310058, "httpStatusCode": 200}', 'c105dc30-d7f2-4105-9bcd-b89043d74c5b', NULL, NULL, NULL, false, false),
	('db39b165-9a38-4ba8-8123-0156351b0175', 'Audio Mp3', 'HistoryTR.mp3', NULL, '2026-10-20 09:44:22.822506+00', '2026-10-20 09:44:22.822506+00', '2026-10-20 09:44:22.822506+00', '{"eTag": "\"3d92434f9e2dc3f8adbb742a02b4df16-1\"", "size": 2393615, "mimetype": "audio/mpeg", "cacheControl": "max-age=3600", "lastModified": "2026-10-20T09:44:20.000Z", "contentLength": 2393615, "httpStatusCode": 200}', '8d01a543-6237-4605-bb26-1ea2dc2edf48', NULL, NULL, NULL, false, false),
	('52e0dfc8-ce3f-4869-9e84-2c7a3ef91e3c', 'Audio Mp3', 'CityGuideBA.mp3', NULL, '2026-10-20 09:44:22.843007+00', '2026-10-20 09:44:22.843007+00', '2026-10-20 09:44:22.843007+00', '{"eTag": "\"056ed869e950466cefe5c4d22819c850-1\"", "size": 1533035, "mimetype": "audio/mpeg", "cacheControl": "max-age=3600", "lastModified": "2026-10-20T09:44:23.000Z", "contentLength": 1533035, "httpStatusCode": 200}', '31d86c33-7e35-412b-bb36-8e471a54d05d', NULL, NULL, NULL, false, false),
	('4839839f-28f1-45a5-ab1e-f1f72f68e704', 'Audio Mp3', 'Kapija.mp3', NULL, '2026-10-20 09:44:34.705377+00', '2026-10-20 09:44:34.705377+00', '2026-10-20 09:44:34.705377+00', '{"eTag": "\"a75667632a0e748263f756eba825951c-1\"", "size": 66044, "mimetype": "audio/mpeg", "cacheControl": "max-age=3600", "lastModified": "2026-10-20T09:44:35.000Z", "contentLength": 66044, "httpStatusCode": 200}', 'e1e455d9-05cb-4891-a5e2-648c693ce8de', NULL, NULL, NULL, false, false),
	('bd727ff0-185e-45f0-aa65-e592632803fc', 'Audio Mp3', 'Panonica.mp3', NULL, '2026-10-20 09:44:35.341284+00', '2026-10-20 09:44:35.341284+00', '2026-10-20 09:44:35.341284+00', '{"eTag": "\"3564c02232538ca61d1a36dd0094a5a4-1\"", "size": 190800, "mimetype": "audio/mpeg", "cacheControl": "max-age=3600", "lastModified": "2026-10-20T09:44:35.000Z", "contentLength": 190800, "httpStatusCode": 200}', '6d9b611e-edfd-49cb-88c7-ad75c7248a1e', NULL, NULL, NULL, false, false),
	('5ccde238-be17-40ca-aacb-1a1ad9cb4689', 'Audio Mp3', 'tvrtkoPark.mp3', NULL, '2026-10-20 09:44:35.356102+00', '2026-10-20 09:44:35.356102+00', '2026-10-20 09:44:35.356102+00', '{"eTag": "\"43b74f95ce75f00060beca0db2160445-1\"", "size": 315692, "mimetype": "audio/mpeg", "cacheControl": "max-age=3600", "lastModified": "2026-10-20T09:44:35.000Z", "contentLength": 315692, "httpStatusCode": 200}', 'bd5d08c6-998b-46ce-b446-74d9493fb7aa', NULL, NULL, NULL, false, false),
	('0f0718f9-3bc4-45a0-87b5-13c669153517', 'Audio Mp3', 'SaltPark.mp3', NULL, '2026-10-20 09:44:35.367213+00', '2026-10-20 09:44:35.367213+00', '2026-10-20 09:44:35.367213+00', '{"eTag": "\"51a6c26e0cd152f13618ec53f0e975b3-1\"", "size": 174764, "mimetype": "audio/mpeg", "cacheControl": "max-age=3600", "lastModified": "2026-10-20T09:44:35.000Z", "contentLength": 174764, "httpStatusCode": 200}', '5ab556dc-0b34-4d87-ba02-cae5ff19d6b1', NULL, NULL, NULL, false, false),
	('bcfda7fb-3dcf-4f1a-a0ea-e85175235353', 'Audio Mp3', 'slapovi.mp3', NULL, '2026-10-20 09:44:35.536023+00', '2026-10-20 09:44:35.536023+00', '2026-10-20 09:44:35.536023+00', '{"eTag": "\"2768b2a61ddf11bd37e23e26fdfa33ec-1\"", "size": 205629, "mimetype": "audio/mpeg", "cacheControl": "max-age=3600", "lastModified": "2026-10-20T09:44:35.000Z", "contentLength": 205629, "httpStatusCode": 200}', 'd82546c0-8c7d-4171-a457-b471f7c26ea7', NULL, NULL, NULL, false, false);


--
-- Data for Name: s3_multipart_uploads; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--



--
-- Data for Name: s3_multipart_uploads_parts; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--



--
-- Data for Name: vector_indexes; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--



--
-- Name: refresh_tokens_id_seq; Type: SEQUENCE SET; Schema: auth; Owner: supabase_auth_admin
--

SELECT pg_catalog.setval('"auth"."refresh_tokens_id_seq"', 282, true);


--
-- Name: Audio_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('"public"."Audio_id_seq"', 1, false);


--
-- Name: calendar_events_event_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('"public"."calendar_events_event_id_seq"', 97, true);


--
-- Name: verification_attempts_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('"public"."verification_attempts_id_seq"', 200, true);


--
-- Name: xp_transactions_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('"public"."xp_transactions_id_seq"', 129, true);


--
-- PostgreSQL database dump complete
--

-- \unrestrict WCPCYrlCK823ezBuTdXuNyhtX9PtK1fmQdMzhiUmdzeUaF94k2hWBFc6wvktqAy

RESET ALL;
