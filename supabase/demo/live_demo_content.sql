-- LIVE DEMO CONTENT (IMPLEMENTATION_PLAN.md Section 18, question 42). NOT medically reviewed.
--
-- Purpose: let markers, testers and possible buyers see S5, S6 and S7 working on the live app while
-- launch gate L1 (review by a qualified healthcare professional) is still open.
-- Every row is stamped reviewed_by = 'DEMO: not medically reviewed (gate L1 open)', so the database
-- itself records that no review happened. Vercel must also have VITE_DEMO_CONTENT=true, so the screens
-- say "Demo version: ..." and show no review date.
--
-- How to run: Supabase dashboard -> SQL Editor -> paste this whole file -> Run.
-- Safe to run again: it first removes only rows stamped 'DEMO:'.
-- When the real reviewed content is ready: run the "remove" block at the bottom, enter the reviewed
-- rows, and remove VITE_DEMO_CONTENT in Vercel.
--
-- Text written in plain words from widely published general guidance (Diabetes South Africa, SEMDSA,
-- National Department of Health). No doses, no personal targets, no diagnosis (PRD BR19, D1).

begin;

-- Guard: never mix demo rows with real (reviewed) content. Stops here and changes nothing.
do $$
begin
  if exists (select 1 from public.topics where reviewed_by not like 'DEMO:%')
     or exists (select 1 from public.safety_items where reviewed_by not like 'DEMO:%')
     or exists (select 1 from public.family_tips where reviewed_by not like 'DEMO:%')
     or exists (select 1 from public.resources where reviewed_by not like 'DEMO:%') then
    raise exception 'Real (non-demo) content already exists. Demo content was NOT added.';
  end if;
end;
$$;

delete from public.topics where reviewed_by like 'DEMO:%';
delete from public.safety_items where reviewed_by like 'DEMO:%';
delete from public.family_tips where reviewed_by like 'DEMO:%';
delete from public.resources where reviewed_by like 'DEMO:%';

insert into public.topics (slug, title_en, summary_en, body_en, reading_minutes, sort_order, is_published, reviewed_at, reviewed_by, review_due) values
  ('what-is-diabetes', 'What is diabetes?', 'The basics in plain words',
   E'Diabetes is a long-term condition where there is too much sugar (glucose) in the blood.\n\nYour body uses a hormone called insulin to move sugar from the blood into your cells, where it is used for energy. With diabetes, the body does not make enough insulin, or it cannot use its insulin well. The sugar then stays in the blood.\n\nOver many years, high blood sugar can damage the eyes, kidneys, nerves, feet, heart and blood vessels. The good news: with regular care, healthy habits and the treatment your clinic gives you, many people with diabetes live long and full lives.\n\nIf you have questions about your own diabetes, ask your clinic.',
   3, 1, true, current_date, 'DEMO: not medically reviewed (gate L1 open)', current_date + interval '3 months'),
  ('type-2-diabetes-basics', 'Type 2 diabetes basics', 'What it is and how it is managed',
   E'Type 2 is the most common kind of diabetes in adults. It often develops slowly, and some people have no signs for years. That is why clinic check-ups matter.\n\nThings that raise the chance of Type 2 diabetes include carrying extra weight, being less active, getting older, and having family members with diabetes.\n\nType 2 diabetes is managed with a mix of healthy eating, being active, checking your blood sugar if your clinic asks you to, and taking any medicine exactly as your clinic prescribed. Your clinic will tell you which of these is right for you.\n\nNever stop or change your medicine without talking to your clinic first.',
   4, 2, true, current_date, 'DEMO: not medically reviewed (gate L1 open)', current_date + interval '3 months'),
  ('eating-well', 'Eating well', 'Simple ideas for everyday meals',
   E'You do not need special or expensive food to eat well with diabetes. Small, steady changes help most.\n\n- Fill half your plate with vegetables, such as cabbage, spinach, carrots or green beans.\n- Choose smaller portions of starch like pap, rice and bread, and choose brown or whole-grain options when you can.\n- Add some protein, such as beans, lentils, eggs, fish or chicken.\n- Drink water instead of fizzy drinks and sweet juices.\n- Cut down on sugar, fried food and very salty food.\n\nTry to eat at regular times. A clinic dietitian or nurse can help you plan meals that suit your budget and your family.',
   4, 3, true, current_date, 'DEMO: not medically reviewed (gate L1 open)', current_date + interval '3 months'),
  ('moving-more', 'Moving more', 'Gentle ways to be active',
   E'Being active helps your body use insulin better, and it is good for your heart, your weight and your mood.\n\nYou do not need a gym. Walking, dancing, gardening, cleaning the house or taking the stairs all count. Start slowly, for example with a short walk after a meal, and build up over time.\n\nWear comfortable shoes and check your feet after being active. If you feel shaky, dizzy or unwell while active, stop and rest.\n\nAsk your clinic before you start, especially if you have heart problems, foot problems or take medicine that can make your blood sugar go low.',
   3, 4, true, current_date, 'DEMO: not medically reviewed (gate L1 open)', current_date + interval '3 months'),
  ('check-ups-and-complications', 'Check-ups and complications', 'Why clinic visits matter',
   E'Diabetes can cause problems slowly and quietly, often before you feel anything. Regular check-ups find problems early, when they are easier to treat.\n\nAt your clinic, ask about:\n- your blood sugar results over time\n- your blood pressure\n- your eyes\n- your kidneys\n- your feet\n\nLook at your feet every day. Tell your clinic straight away about any cut, sore or colour change that does not heal.\n\nTake your Diary readings to your clinic visits. They help your nurse or doctor understand how you are doing between visits.',
   4, 5, true, current_date, 'DEMO: not medically reviewed (gate L1 open)', current_date + interval '3 months'),
  ('supporting-someone-with-diabetes', 'Supporting someone with diabetes', 'How family and friends can help',
   E'Living with diabetes every day can be tiring. Support from family and friends makes a real difference.\n\n- Learn the warning signs of low and high blood sugar (see the Safety Guide), so you can help early.\n- Ask how you can help instead of taking over. The person with diabetes is in charge of their own care.\n- Eat the same healthy meals together, so they do not have to eat differently from everyone else.\n- Be active together, for example a walk after supper.\n- Offer to go with them to clinic visits.\n\nIf they become very unwell, confused or cannot be woken, call 112 from a cell phone or 10177 for an ambulance.',
   3, 6, true, current_date, 'DEMO: not medically reviewed (gate L1 open)', current_date + interval '3 months');

insert into public.safety_items (section, text_en, sort_order, is_published, reviewed_at, reviewed_by, review_due) values
  ('low', 'Shaking or feeling jittery', 1, true, current_date, 'DEMO: not medically reviewed (gate L1 open)', current_date + interval '3 months'),
  ('low', 'Sweating', 2, true, current_date, 'DEMO: not medically reviewed (gate L1 open)', current_date + interval '3 months'),
  ('low', 'Sudden hunger', 3, true, current_date, 'DEMO: not medically reviewed (gate L1 open)', current_date + interval '3 months'),
  ('low', 'Feeling dizzy or confused', 4, true, current_date, 'DEMO: not medically reviewed (gate L1 open)', current_date + interval '3 months'),
  ('low', 'A fast heartbeat', 5, true, current_date, 'DEMO: not medically reviewed (gate L1 open)', current_date + interval '3 months'),
  ('high', 'Feeling very thirsty', 1, true, current_date, 'DEMO: not medically reviewed (gate L1 open)', current_date + interval '3 months'),
  ('high', 'Passing urine more often', 2, true, current_date, 'DEMO: not medically reviewed (gate L1 open)', current_date + interval '3 months'),
  ('high', 'Blurred eyesight', 3, true, current_date, 'DEMO: not medically reviewed (gate L1 open)', current_date + interval '3 months'),
  ('high', 'Feeling very tired', 4, true, current_date, 'DEMO: not medically reviewed (gate L1 open)', current_date + interval '3 months'),
  ('high', 'Feeling sick (nausea)', 5, true, current_date, 'DEMO: not medically reviewed (gate L1 open)', current_date + interval '3 months'),
  ('urgent', 'The person is unconscious or cannot be woken', 1, true, current_date, 'DEMO: not medically reviewed (gate L1 open)', current_date + interval '3 months'),
  ('urgent', 'They are very confused or cannot speak clearly', 2, true, current_date, 'DEMO: not medically reviewed (gate L1 open)', current_date + interval '3 months'),
  ('urgent', 'They have a fit (seizure)', 3, true, current_date, 'DEMO: not medically reviewed (gate L1 open)', current_date + interval '3 months'),
  ('urgent', 'They breathe fast and deeply, or keep vomiting', 4, true, current_date, 'DEMO: not medically reviewed (gate L1 open)', current_date + interval '3 months'),
  ('urgent', 'You are not sure. It is always safer to call', 5, true, current_date, 'DEMO: not medically reviewed (gate L1 open)', current_date + interval '3 months');

insert into public.family_tips (text_en, sort_order, is_published, reviewed_at, reviewed_by, review_due) values
  ('Learn the signs of low and high blood sugar so you can spot them early.', 1, true, current_date, 'DEMO: not medically reviewed (gate L1 open)', current_date + interval '3 months'),
  ('Ask how you can help instead of taking over.', 2, true, current_date, 'DEMO: not medically reviewed (gate L1 open)', current_date + interval '3 months'),
  ('Offer to go to clinic visits if they would like company.', 3, true, current_date, 'DEMO: not medically reviewed (gate L1 open)', current_date + interval '3 months'),
  ('Plan meals together and keep healthy snacks at home.', 4, true, current_date, 'DEMO: not medically reviewed (gate L1 open)', current_date + interval '3 months'),
  ('Know the emergency numbers: 112 from a cell phone and 10177 for an ambulance.', 5, true, current_date, 'DEMO: not medically reviewed (gate L1 open)', current_date + interval '3 months');

insert into public.resources (name, description_en, url, sort_order, is_published, reviewed_at, reviewed_by, review_due) values
  ('Diabetes South Africa', 'A non-profit that supports and speaks up for people with diabetes in South Africa', 'https://www.diabetessa.org.za', 1, true, current_date, 'DEMO: not medically reviewed (gate L1 open)', current_date + interval '3 months'),
  ('SEMDSA', 'The Society for Endocrinology, Metabolism and Diabetes of South Africa: guidelines and news', 'https://www.semdsa.org.za', 2, true, current_date, 'DEMO: not medically reviewed (gate L1 open)', current_date + interval '3 months'),
  ('National Department of Health', 'Public health services, clinic information and health campaigns', 'https://www.health.gov.za', 3, true, current_date, 'DEMO: not medically reviewed (gate L1 open)', current_date + interval '3 months');

commit;

-- Check: expect 6, 15, 5, 3.
select
  (select count(*) from public.topics where is_published) as topics,
  (select count(*) from public.safety_items where is_published) as safety_items,
  (select count(*) from public.family_tips where is_published) as family_tips,
  (select count(*) from public.resources where is_published) as resources;

-- REMOVE the demo content later (run on its own when the reviewed content is ready):
-- delete from public.topics where reviewed_by like 'DEMO:%';
-- delete from public.safety_items where reviewed_by like 'DEMO:%';
-- delete from public.family_tips where reviewed_by like 'DEMO:%';
-- delete from public.resources where reviewed_by like 'DEMO:%';
