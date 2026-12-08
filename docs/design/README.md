# MovieLog — Design

Medium-fidelity wireframes for every screen in `docs/SPEC.md`. They define the **layout** — what is on each screen and where. Build them with Tailwind and shadcn/ui; match the structure, not the pixels.

| File | Use it for |
|---|---|
| `wireframes.html` | The full design in one page. Open it in a browser. |
| `screens/*.png` | One image per screen and state — for PR descriptions, phone viewing, and as input for AI tools. |

Start with **`00 Spec — layout grid, colors, legend`**: container width, header height, grid columns, colors and how to read the frames.

## How to read the frames

- **Blue tags** name the shadcn/ui component to use (`Card`, `Button`, `AlertDialog`…). They are notes, not UI.
- **Gray dashed boxes** are images from TMDB: posters 2:3, backdrops 16:9 — render them with `next/image`.
- Every state is drawn at **1280 px (desktop)** and **390 px (mobile)**.
- Movie titles, names and reviews are sample data.

## Screens

| # | Screen | Route | Spec | States |
|---|---|---|---|---|
| 00 | Layout grid, colors, legend | — | §5.7 | [image](<screens/00 Spec — layout grid, colors, legend.png>) |
| 01 | Home | `/` | §3.1 | [a popular](<screens/01a Home — popular (desktop).png>) · [b loading](<screens/01b Home — loading (desktop).png>) |
| 02 | Search | `/search?q=` | §3.2 | [a results](<screens/02a Search — results (desktop).png>) · [b empty query](<screens/02b Search — empty query (desktop).png>) · [c nothing found](<screens/02c Search — nothing found (desktop).png>) |
| 03 | Movie page | `/movies/[id]` | §3.3 | [a guest](<screens/03a Movie — guest (desktop).png>) · [b signed in, no review](<screens/03b Movie — signed in, no review (desktop).png>) · [c has review](<screens/03c Movie — signed in, has review (desktop).png>) · [d delete dialog](<screens/03d Movie — delete review AlertDialog (desktop).png>) |
| 04 | Sign up | `/sign-up` | §3.4 | [a form](<screens/04a Sign up (desktop).png>) · [b validation errors](<screens/04b Sign up — validation errors (desktop).png>) |
| 05 | Sign in | `/sign-in` | §3.4 | [a form](<screens/05a Sign in (desktop).png>) · [b invalid credentials](<screens/05b Sign in — invalid credentials (desktop).png>) |
| 06 | Watchlist | `/watchlist` | §3.5 | [a with items, menu open](<screens/06a Watchlist — with menu open (desktop).png>) · [b empty](<screens/06b Watchlist — empty (desktop).png>) |
| 07 | Profile | `/users/[username]` | §3.6 | [desktop](<screens/07 Profile (desktop).png>) |
| 08 | About | `/about` | §3.7, §8 | [desktop](<screens/08 About (desktop).png>) |
| 09 | Not found | any unknown URL | §3.3, §3.6 | [desktop](<screens/09 404 — Page not found (desktop).png>) |

Each state also has a `(mobile)` image with the same name.

## Not drawn — build from what's here

- **Editing a review** — the "Rate this movie" form from 03b, filled with the current rating and text, with "Save" and "Cancel".
- **Loading states of other pages** — the same Skeleton approach as 01b.
- **Error pages** (`error.tsx`) — the 404 layout with a "Try again" button instead of "Back to Home".
- **Header for a signed-in user on mobile** — the avatar with the same DropdownMenu as on desktop (06a).
