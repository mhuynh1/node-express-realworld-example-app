import prisma from '../../../prisma/prisma-client';
import { createUser } from '../auth/auth.service';
import { followUser } from '../profile/profile.service';
import {
  addComment,
  createArticle,
  favoriteArticle,
} from '../article/article.service';

export async function resetDatabase(): Promise<void> {
  await prisma.$executeRawUnsafe(`
    TRUNCATE TABLE "Comment", "Article", "User", "Tag" RESTART IDENTITY CASCADE
  `);
}

export async function seedDatabase(): Promise<void> {
  await resetDatabase();

  const password = 'test-password';

  const noimageuser = await createUser({
    email: 'noimageuser@example.com',
    username: 'not_image_user',
    password,
    bio: 'No image user bio',
    image: '',
    demo: true,
  });
  const nobiouser = await createUser({
    email: 'nobiouser@example.com',
    username: 'no_bio_user',
    password,
    bio: '',
    image: 'https://api.dicebear.com/7.x/bottts/svg?seed=no_bio_user',
    demo: true,
  });
  const maxuser = await createUser({
    email: 'maxuser@example.com',
    username: 'max_user',
    password,
    bio: 'Max user bio',
    image: 'https://api.dicebear.com/7.x/bottts/svg?seed=max_user',
    demo: true,
  });
  const olivia = await createUser({
    email: 'olivia@example.com',
    username: 'olivia',
    password,
    bio: 'Product designer sharing everyday inspiration.',
    image: 'https://api.dicebear.com/7.x/bottts/svg?seed=olivia',
    demo: true,
  });
  const sam = await createUser({
    email: 'sam@example.com',
    username: 'sam',
    password,
    bio: 'Engineering notes, shipping updates, and a bit of coffee.',
    image: 'https://api.dicebear.com/7.x/bottts/svg?seed=sam',
    demo: true,
  });
  await createUser({
    email: 'minuser@example.com',
    username: 'min_user',
    password,
    bio: '',
    image: '',
    demo: true,
  });

  await followUser(noimageuser.username, nobiouser.id);
  await followUser(noimageuser.username, maxuser.id);
  await followUser(noimageuser.username, olivia.id);
  await followUser(nobiouser.username, maxuser.id);
  await followUser(sam.username, maxuser.id);
  await followUser(olivia.username, sam.id);

  await prisma.tag.createMany({
    data: [
      { name: 'tag-1' },
      { name: 'tag-2' },
      { name: 'tag-lonely' },
      { name: 'tag-3' },
      { name: 'tag-4' },
    ],
  });

  const noFavoritesArticle = await createArticle(
    { title: 'No favorites article', description: 'desc', body: 'body', tagList: ['tag-1'] },
    noimageuser.id,
  );
  const noTagsArticle = await createArticle(
    { title: 'No tags article', description: 'desc', body: 'body' },
    maxuser.id,
  );
  const noCommentsArticle = await createArticle(
    { title: 'No comments article', description: 'desc', body: 'body', tagList: ['tag-2'] },
    maxuser.id,
  );
  const maxArticle = await createArticle(
    { title: 'Max article', description: 'desc', body: 'body', tagList: ['tag-1', 'tag-2'] },
    maxuser.id,
  );
  const cityLightsArticle = await createArticle(
    {
      title: 'City lights at dusk',
      description: 'A short photo essay',
      body: 'The skyline softened into purple and gold as the streets started to fill with evening traffic.',
      tagList: ['tag-lonely'],
    },
    nobiouser.id,
  );
  const releaseNotesArticle = await createArticle(
    {
      title: 'Release notes roundup',
      description: 'A product update summary',
      body: 'This week we shipped faster search, improved avatars, and a much smoother onboarding flow.',
      tagList: ['tag-1', 'tag-2'],
    },
    noimageuser.id,
  );
  const debuggingArticle = await createArticle(
    {
      title: 'Debugging a flaky API',
      description: 'A practical walkthrough',
      body: 'Start by reproducing the problem in a clean environment and trace the failing request through the middleware chain.',
      tagList: ['tag-2'],
    },
    maxuser.id,
  );
  const cozyMorningArticle = await createArticle(
    {
      title: 'Cozy morning notes',
      description: 'Thoughts and tiny wins',
      body: 'A slow start can make room for better creative work. I wrote down three small wins before opening my inbox.',
      tagList: ['tag-3', 'tag-lonely'],
    },
    olivia.id,
  );
  const shippingUpdateArticle = await createArticle(
    {
      title: 'Shipping update from the platform team',
      description: 'A summary of this week’s rollout',
      body: 'Traffic stayed stable, and a few key reliability checks now finish in under a minute during our busiest hour.',
      tagList: ['tag-4', 'tag-1'],
    },
    sam.id,
  );
  const productIdeasArticle = await createArticle(
    {
      title: 'A notebook full of product ideas',
      description: 'A lightweight brainstorming dump',
      body: 'I keep a tiny notebook for edge cases, quick prompts, and half-finished product ideas that deserve a second look.',
      tagList: ['tag-3', 'tag-4'],
    },
    olivia.id,
  );
  const weekendSprintArticle = await createArticle(
    {
      title: 'Weekend sprint recap',
      description: 'What shipped and what we learned',
      body: 'The team wrapped up the weekend sprint with a calmer release process and a few better guardrails for edge cases.',
      tagList: ['tag-1'],
    },
    sam.id,
  );
  const designSystemArticle = await createArticle(
    {
      title: 'Design system polish pass',
      description: 'A smaller UI cleanup that paid off',
      body: 'We tightened spacing, reduced some icon noise, and made the form states much easier to scan at a glance.',
      tagList: ['tag-2', 'tag-lonely'],
    },
    olivia.id,
  );
  const quietWinsArticle = await createArticle(
    {
      title: 'Quiet wins from the week',
      description: 'Tiny improvements that compound',
      body: 'A few small fixes to notifications and empty states gave people a clearer sense of progress without adding friction.',
      tagList: ['tag-4'],
    },
    maxuser.id,
  );
  const coffeeBreakArticle = await createArticle(
    {
      title: 'Coffee break notes',
      description: 'A short team round-up',
      body: 'We spent the last hour comparing onboarding pain points and wrote down a handful of low effort improvements to test next week.',
      tagList: ['tag-3'],
    },
    noimageuser.id,
  );
  const roadmapArticle = await createArticle(
    {
      title: 'Q3 roadmap snapshot',
      description: 'A practical planning summary',
      body: 'The roadmap is leaning into faster reporting, improved reliability checks, and a slightly calmer day-one onboarding flow.',
      tagList: ['tag-1', 'tag-4'],
    },
    sam.id,
  );
  const onboardingArticle = await createArticle(
    {
      title: 'Onboarding feedback loop',
      description: 'Notes from the first week',
      body: 'We collected a handful of tiny friction points and turned them into short, high-value improvements that feel easy to adopt.',
      tagList: ['tag-2', 'tag-3'],
    },
    maxuser.id,
  );
  const tinyWinsArticle = await createArticle(
    {
      title: 'Tiny wins before lunch',
      description: 'An energizing list',
      body: 'A couple of smaller fixes, a cleaner loading state, and a round of better documentation shaped a much calmer workday.',
      tagList: ['tag-lonely'],
    },
    nobiouser.id,
  );
  const releaseChecklistArticle = await createArticle(
    {
      title: 'Release checklist cleanup',
      description: 'A concise quality pass',
      body: 'We trimmed down long manual checks and added a short verification list that helps the team stay consistent across releases.',
      tagList: ['tag-4', 'tag-2'],
    },
    noimageuser.id,
  );
  await createArticle({ title: 'Mint article', description: 'desc', body: 'body' }, nobiouser.id);

  await favoriteArticle(releaseChecklistArticle.slug, maxuser.id);
  await favoriteArticle(noTagsArticle.slug, noimageuser.id);
  await favoriteArticle(noCommentsArticle.slug, maxuser.id);
  await favoriteArticle(maxArticle.slug, maxuser.id);
  await favoriteArticle(maxArticle.slug, noimageuser.id);
  await favoriteArticle(maxArticle.slug, nobiouser.id);
  await favoriteArticle(cityLightsArticle.slug, maxuser.id);
  await favoriteArticle(releaseNotesArticle.slug, nobiouser.id);
  await favoriteArticle(debuggingArticle.slug, noimageuser.id);
  await favoriteArticle(cozyMorningArticle.slug, sam.id);
  await favoriteArticle(shippingUpdateArticle.slug, olivia.id);
  await favoriteArticle(shippingUpdateArticle.slug, maxuser.id);
  await favoriteArticle(productIdeasArticle.slug, noimageuser.id);
  await favoriteArticle(weekendSprintArticle.slug, nobiouser.id);
  await favoriteArticle(designSystemArticle.slug, sam.id);
  await favoriteArticle(quietWinsArticle.slug, olivia.id);
  await favoriteArticle(coffeeBreakArticle.slug, maxuser.id);
  await favoriteArticle(roadmapArticle.slug, noimageuser.id);
  await favoriteArticle(onboardingArticle.slug, sam.id);
  await favoriteArticle(tinyWinsArticle.slug, olivia.id);

  await addComment('Niceeeee post', noFavoritesArticle.slug, maxuser.id);
  await addComment('Thanks for sharing', noTagsArticle.slug, noimageuser.id);
  await addComment('Great article!', maxArticle.slug, nobiouser.id);
  await addComment('Interesting read.', maxArticle.slug, maxuser.id);
  await addComment('This is such a cozy vibe.', cityLightsArticle.slug, noimageuser.id);
  await addComment('The release recap is super clear.', releaseNotesArticle.slug, maxuser.id);
  await addComment('Helpful debugging checklist.', debuggingArticle.slug, nobiouser.id);
  await addComment('This one feels calming and focused.', cozyMorningArticle.slug, sam.id);
  await addComment('A nice operational summary.', shippingUpdateArticle.slug, olivia.id);
  await addComment('I want to try this idea next week.', productIdeasArticle.slug, maxuser.id);
  await addComment('This sprint recap is very readable.', weekendSprintArticle.slug, noimageuser.id);
  await addComment('The spacing cleanup looks much cleaner now.', designSystemArticle.slug, nobiouser.id);
  await addComment('These quiet wins are the best kind.', quietWinsArticle.slug, sam.id);
  await addComment('Great context for the team chat.', coffeeBreakArticle.slug, olivia.id);
  await addComment('This roadmap makes the next quarter feel clearer.', roadmapArticle.slug, maxuser.id);
  await addComment('The onboarding notes are a useful reminder.', onboardingArticle.slug, noimageuser.id);
  await addComment('Tiny wins like this are the easiest to keep.', tinyWinsArticle.slug, sam.id);
  await addComment('Solid release checklist cleanup.', releaseChecklistArticle.slug, nobiouser.id);
}
