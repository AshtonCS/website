// Returns guestbook notes for the site to display.
// Notes are stored by Netlify Forms. To delete one, open your Netlify dashboard,
// then Forms, then "guestbook", and delete the submission.
//
// Needs one environment variable in Netlify: NETLIFY_API_TOKEN
// (a personal access token from Netlify, under User settings, then Applications).
// Only the message text and date are ever sent to visitors. Nothing else.

const API = 'https://api.netlify.com/api/v1';

export default async (req, context) => {
  const token = process.env.NETLIFY_API_TOKEN;
  const siteId = context?.site?.id || process.env.SITE_ID;
  if (!token || !siteId) {
    return Response.json({ error: 'guestbook not configured' }, { status: 503 });
  }

  const headers = { Authorization: `Bearer ${token}` };
  try {
    const formsRes = await fetch(`${API}/sites/${siteId}/forms`, { headers });
    if (!formsRes.ok) throw new Error(`forms ${formsRes.status}`);
    const forms = await formsRes.json();
    const form = forms.find((f) => f.name === 'guestbook');

    let messages = [];
    if (form) {
      const subsRes = await fetch(`${API}/forms/${form.id}/submissions?per_page=200`, { headers });
      if (!subsRes.ok) throw new Error(`submissions ${subsRes.status}`);
      const subs = await subsRes.json();
      messages = subs
        .map((s) => ({
          message: String(s.data?.message ?? '').trim().slice(0, 280),
          date: s.created_at,
        }))
        .filter((m) => m.message);
    }

    return Response.json(
      { messages },
      {
        headers: {
          'Cache-Control': 'public, max-age=30',
          'Netlify-CDN-Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
        },
      },
    );
  } catch (err) {
    console.error(err);
    return Response.json({ error: 'could not load notes' }, { status: 502 });
  }
};

export const config = { path: '/api/guestbook' };
