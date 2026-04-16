import { useEffect, useId, useRef, useState } from 'react';

const DEFAULT_AVATAR_URL =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-hidden="true">
      <defs>
        <linearGradient id="bg" x1="0%" x2="100%" y1="0%" y2="100%">
          <stop offset="0%" stop-color="#f97316" />
          <stop offset="100%" stop-color="#0f766e" />
        </linearGradient>
      </defs>
      <rect width="320" height="320" rx="48" fill="url(#bg)" />
      <circle cx="160" cy="118" r="58" fill="#fed7aa" />
      <path fill="#7c2d12" d="M97 111c0-38 30-68 63-68 35 0 63 31 63 69-8-11-22-22-44-25-18-3-34 4-48 16-10 9-22 13-34 8z" />
      <path fill="#1f2937" d="M67 275c9-50 46-82 93-82 48 0 85 32 94 82H67z" />
      <circle cx="138" cy="116" r="6" fill="#1f2937" />
      <circle cx="182" cy="116" r="6" fill="#1f2937" />
      <path d="M137 149c11 10 35 10 46 0" stroke="#9a3412" stroke-linecap="round" stroke-width="6" fill="none" />
    </svg>
  `);

const profile = {
  name: 'Hannah Iranloye',
  role: 'Frontend Developer',
  location: 'Lagos, Nigeria',
  bio: 'I build accessible interfaces, translate rough ideas into clear product flows, and enjoy making small UI details feel deliberate across mobile and desktop.',
  hobbies: ['Sketching interface ideas', 'Reading product essays', 'Walking at sunset'],
  dislikes: ['Cluttered layouts', 'Unreadable contrast', 'Missing documentation'],
  socials: [
    {
      network: 'github',
      label: 'GitHub',
      href: 'https://github.com/iranloyehannah',
    },
    {
      network: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/iranloyehannah/',
    },
    {
      network: 'x',
      label: 'X',
      href: 'https://x.com/iranloyehannah',
    },
  ],
};

function App() {
  const [currentTime, setCurrentTime] = useState(() => Date.now());
  const [avatarUrl, setAvatarUrl] = useState(DEFAULT_AVATAR_URL);
  const [avatarSourceLabel, setAvatarSourceLabel] = useState('Using the default profile image.');
  const avatarInputId = useId();
  const avatarUploadId = useId();
  const uploadedAvatarUrlRef = useRef(null);

  useEffect(() => {
    const timerId = window.setInterval(() => {
      setCurrentTime(Date.now());
    }, 1000);

    return () => window.clearInterval(timerId);
  }, []);

  useEffect(() => {
    return () => {
      if (uploadedAvatarUrlRef.current) {
        URL.revokeObjectURL(uploadedAvatarUrlRef.current);
      }
    };
  }, []);

  function handleAvatarUrlChange(event) {
    const nextUrl = event.target.value.trim();

    if (uploadedAvatarUrlRef.current) {
      URL.revokeObjectURL(uploadedAvatarUrlRef.current);
      uploadedAvatarUrlRef.current = null;
    }

    if (!nextUrl) {
      setAvatarUrl(DEFAULT_AVATAR_URL);
      setAvatarSourceLabel('Using the default profile image.');
      return;
    }

    setAvatarUrl(nextUrl);
    setAvatarSourceLabel('Using a custom profile image URL.');
  }

  function handleAvatarUpload(event) {
    const [file] = event.target.files ?? [];

    if (!file) {
      return;
    }

    if (uploadedAvatarUrlRef.current) {
      URL.revokeObjectURL(uploadedAvatarUrlRef.current);
    }

    const objectUrl = URL.createObjectURL(file);
    uploadedAvatarUrlRef.current = objectUrl;
    setAvatarUrl(objectUrl);
    setAvatarSourceLabel(`Using uploaded profile image: ${file.name}.`);
  }

  return (
    <main
      data-testid="test-page"
      className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(255,237,213,0.95),_rgba(255,255,255,1)_38%,_rgba(240,253,250,1)_100%)] px-4 py-8 text-slate-900 sm:px-6 lg:px-8"
    >
      <div
        data-testid="test-layout"
        className="mx-auto flex w-full max-w-5xl flex-col gap-6"
      >
        <section
          data-testid="test-intro"
          className="rounded-[2rem] border border-amber-200/70 bg-white/80 p-6 shadow-[0_20px_70px_rgba(15,23,42,0.08)] backdrop-blur"
          aria-labelledby="profile-page-title"
        >
          <p
            data-testid="test-intro-eyebrow"
            className="text-sm font-semibold uppercase tracking-[0.24em] text-teal-700"
          >
            Frontend Wizards
          </p>
          <h1
            id="profile-page-title"
            data-testid="test-intro-title"
            className="mt-3 max-w-3xl break-words text-4xl font-black tracking-tight text-slate-900 sm:text-5xl"
          >
            Stage 1B Profile Card
          </h1>
          <p
            data-testid="test-intro-copy"
            className="mt-4 max-w-3xl break-words text-base leading-7 text-slate-700"
          >
            A semantic, accessible, and responsive profile card built with React 19 and
            Tailwind CSS 4. Every visible element includes a stable test id.
          </p>
        </section>

        <article
          data-testid="test-profile-card"
          aria-labelledby="test-user-name"
          className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_24px_80px_rgba(15,23,42,0.12)]"
        >
          <div
            data-testid="test-profile-shell"
            className="grid gap-0 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]"
          >
            <figure
              data-testid="test-avatar-figure"
              className="flex flex-col justify-between gap-6 bg-slate-950 p-6 text-white sm:p-8"
            >
              <img
                data-testid="test-user-avatar"
                src={avatarUrl}
                alt={`Portrait of ${profile.name}`}
                className="aspect-square w-full rounded-[1.5rem] border border-white/10 object-cover shadow-2xl"
              />
              <figcaption
                data-testid="test-avatar-caption"
                className="space-y-2"
              >
                <p
                  data-testid="test-avatar-role"
                  className="text-sm font-semibold uppercase tracking-[0.22em] text-amber-300"
                >
                  {profile.role}
                </p>
                <p
                  data-testid="test-avatar-location"
                  className="text-sm leading-6 text-slate-300"
                >
                  Based in {profile.location}
                </p>
                <p
                  data-testid="test-avatar-source-status"
                  className="text-sm leading-6 text-slate-400"
                  aria-live="polite"
                >
                  {avatarSourceLabel}
                </p>
              </figcaption>
            </figure>

            <div
              data-testid="test-profile-content"
              className="flex flex-col gap-8 p-6 sm:p-8"
            >
              <header
                data-testid="test-profile-header"
                className="flex flex-col gap-4 border-b border-slate-200 pb-6"
              >
                <div
                  data-testid="test-profile-heading-group"
                  className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between"
                >
                  <div
                    data-testid="test-profile-heading-copy"
                    className="min-w-0"
                  >
                    <h2
                      data-testid="test-user-name"
                      className="break-words text-3xl font-black tracking-tight text-slate-950 sm:text-4xl"
                    >
                      {profile.name}
                    </h2>
                    <p
                      data-testid="test-profile-role-text"
                      className="mt-2 break-words text-base font-medium text-teal-700"
                    >
                      {profile.role}
                    </p>
                  </div>

                  <p
                    data-testid="test-user-time"
                    className="inline-flex w-fit items-center rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-900"
                    aria-live="polite"
                    aria-atomic="true"
                  >
                    {currentTime}
                  </p>
                </div>

                <p
                  data-testid="test-user-bio"
                  className="max-w-2xl break-words text-base leading-7 text-slate-700"
                >
                  {profile.bio}
                </p>
              </header>

              <section
                data-testid="test-avatar-controls-section"
                className="grid gap-4 rounded-[1.5rem] bg-slate-50 p-5"
                aria-labelledby="avatar-controls-title"
              >
                <h3
                  id="avatar-controls-title"
                  data-testid="test-avatar-controls-title"
                  className="text-lg font-bold text-slate-900"
                >
                  Profile Image Controls
                </h3>
                <div
                  data-testid="test-avatar-controls-grid"
                  className="grid gap-4 lg:grid-cols-2"
                >
                  <label
                    data-testid="test-avatar-url-label"
                    htmlFor={avatarInputId}
                    className="grid gap-2 text-sm font-medium text-slate-700"
                  >
                    Avatar URL
                    <input
                      id={avatarInputId}
                      data-testid="test-avatar-url-input"
                      type="url"
                      placeholder="https://example.com/profile.jpg"
                      onChange={handleAvatarUrlChange}
                      className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:ring-4 focus:ring-teal-100"
                    />
                  </label>

                  <label
                    data-testid="test-avatar-upload-label"
                    htmlFor={avatarUploadId}
                    className="grid gap-2 text-sm font-medium text-slate-700"
                  >
                    Upload image
                    <input
                      id={avatarUploadId}
                      data-testid="test-avatar-upload-input"
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarUpload}
                      className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 file:mr-4 file:rounded-lg file:border-0 file:bg-slate-900 file:px-3 file:py-2 file:font-semibold file:text-white hover:file:bg-slate-700 focus:outline-none focus:ring-4 focus:ring-teal-100"
                    />
                  </label>
                </div>
              </section>

              <nav
                data-testid="test-user-social-links"
                aria-label="Social media links"
                className="grid gap-3"
              >
                <h3
                  data-testid="test-social-heading"
                  className="text-lg font-bold text-slate-900"
                >
                  Social Links
                </h3>
                <ul
                  data-testid="test-social-list"
                  className="flex flex-wrap gap-3"
                >
                  {profile.socials.map((social) => (
                    <li
                      key={social.network}
                      data-testid={`test-social-item-${social.network}`}
                    >
                      <a
                        data-testid={`test-user-social-${social.network}`}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-teal-600 hover:text-teal-700 focus:outline-none focus:ring-4 focus:ring-teal-100"
                      >
                        {social.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div
                data-testid="test-profile-lists"
                className="grid gap-4 lg:grid-cols-2"
              >
                <section
                  data-testid="test-hobbies-section"
                  aria-labelledby="hobbies-heading"
                  className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <h3
                    id="hobbies-heading"
                    data-testid="test-hobbies-heading"
                    className="text-lg font-bold text-slate-900"
                  >
                    Hobbies
                  </h3>
                  <ul
                    data-testid="test-user-hobbies"
                    className="mt-4 grid gap-3 text-sm leading-6 text-slate-700"
                  >
                    {profile.hobbies.map((hobby, index) => (
                      <li
                        key={hobby}
                        data-testid={`test-user-hobby-item-${index + 1}`}
                        className="rounded-2xl bg-amber-50 px-4 py-3"
                      >
                        {hobby}
                      </li>
                    ))}
                  </ul>
                </section>

                <section
                  data-testid="test-dislikes-section"
                  aria-labelledby="dislikes-heading"
                  className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <h3
                    id="dislikes-heading"
                    data-testid="test-dislikes-heading"
                    className="text-lg font-bold text-slate-900"
                  >
                    Dislikes
                  </h3>
                  <ul
                    data-testid="test-user-dislikes"
                    className="mt-4 grid gap-3 text-sm leading-6 text-slate-700"
                  >
                    {profile.dislikes.map((dislike, index) => (
                      <li
                        key={dislike}
                        data-testid={`test-user-dislike-item-${index + 1}`}
                        className="rounded-2xl bg-teal-50 px-4 py-3"
                      >
                        {dislike}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}

export default App;
