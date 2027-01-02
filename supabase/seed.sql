-- Demo content so the feed is alive on a fresh project. Run after schema.sql.
-- Demo profiles have no login (auth_id is null); register a real account to post.

insert into public.profiles (id, username, created_at) values
  ('11111111-1111-1111-1111-111111111111', 'SteadyNorth_410', now() - interval '30 days'),
  ('22222222-2222-2222-2222-222222222222', 'CalmHarbor_163', now() - interval '28 days'),
  ('33333333-3333-3333-3333-333333333333', 'OpenMind_721', now() - interval '25 days'),
  ('44444444-4444-4444-4444-444444444444', 'KindLedger_590', now() - interval '20 days'),
  ('55555555-5555-5555-5555-555555555555', 'StillWaters_472', now() - interval '15 days'),
  ('66666666-6666-6666-6666-666666666666', 'ClearTrail_336', now() - interval '10 days')
on conflict (id) do nothing;

insert into public.posts (id, author_id, body, topic, created_at) values
  (
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    '11111111-1111-1111-1111-111111111111',
    'I''m honestly getting tired of being the person everyone expects to have everything figured out. Sometimes I just want to say I don''t know what I''m doing either.',
    'frustrations',
    now() - interval '42 minutes'
  ),
  (
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
    '33333333-3333-3333-3333-333333333333',
    'Does anyone else feel like career growth becomes more complicated the older you get? The responsibilities keep increasing, but so do the expectations.',
    'work',
    now() - interval '132 minutes'
  ),
  (
    'cccccccc-cccc-cccc-cccc-cccccccccccc',
    '55555555-5555-5555-5555-555555555555',
    'Sometimes you need advice, but you''re not necessarily looking for someone to tell you what to do. You just want someone to listen.',
    'wellbeing',
    now() - interval '310 minutes'
  )
on conflict (id) do nothing;

insert into public.comments (id, post_id, author_id, parent_id, body, created_at) values
  ('d1111111-1111-1111-1111-111111111111', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '22222222-2222-2222-2222-222222222222', null, 'This hit me harder than I expected. I''ve been the steady one in my family for years and nobody ever asks how I''m doing.', now() - interval '30 minutes'),
  ('d2222222-2222-2222-2222-222222222222', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '33333333-3333-3333-3333-333333333333', 'd1111111-1111-1111-1111-111111111111', 'People rarely ask the ones who seem fine. How are you doing today, honestly?', now() - interval '24 minutes'),
  ('d3333333-3333-3333-3333-333333333333', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '11111111-1111-1111-1111-111111111111', 'd1111111-1111-1111-1111-111111111111', 'Tired, but better for saying it out loud. Thanks for asking.', now() - interval '18 minutes'),
  ('d4444444-4444-4444-4444-444444444444', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '44444444-4444-4444-4444-444444444444', null, 'I started saying "I''m working on it" instead of pretending I have the answer. Small change, big relief.', now() - interval '20 minutes'),
  ('d5555555-5555-5555-5555-555555555555', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '66666666-6666-6666-6666-666666666666', null, 'Yes. Early on, growth was about learning. Now it is about deciding what to carry and what to put down.', now() - interval '110 minutes'),
  ('d6666666-6666-6666-6666-666666666666', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '33333333-3333-3333-3333-333333333333', 'd5555555-5555-5555-5555-555555555555', 'What did you put down?', now() - interval '96 minutes')
on conflict (id) do nothing;

insert into public.post_likes (post_id, user_id) values
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '22222222-2222-2222-2222-222222222222'),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '33333333-3333-3333-3333-333333333333'),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '44444444-4444-4444-4444-444444444444'),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '55555555-5555-5555-5555-555555555555'),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '66666666-6666-6666-6666-666666666666'),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '11111111-1111-1111-1111-111111111111'),
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', '22222222-2222-2222-2222-222222222222'),
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', '33333333-3333-3333-3333-333333333333')
on conflict do nothing;

insert into public.comment_likes (comment_id, user_id) values
  ('d1111111-1111-1111-1111-111111111111', '33333333-3333-3333-3333-333333333333'),
  ('d1111111-1111-1111-1111-111111111111', '44444444-4444-4444-4444-444444444444'),
  ('d2222222-2222-2222-2222-222222222222', '11111111-1111-1111-1111-111111111111')
on conflict do nothing;

insert into public.reposts (post_id, user_id, created_at) values
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '22222222-2222-2222-2222-222222222222', now() - interval '25 minutes')
on conflict do nothing;
