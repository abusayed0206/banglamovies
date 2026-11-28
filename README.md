# বাংলা চলচ্চিত্র · Bangla Movies

[![গোধূলিতে বাংলার নদী](public/bengal-river.webp)](https://movies.sayed.app/)

বাংলা সিনেমা ও টিভি সিরিজ খুঁজুন, চলচ্চিত্রের তথ্য দেখুন এবং সাঈদের Trakt দেখার ইতিহাস ঘুরে দেখুন।

[ওয়েবসাইট](https://movies.sayed.app/) · [টিভি সিরিজ](https://movies.sayed.app/tv) · [Trakt পরিসংখ্যান](https://movies.sayed.app/trakt) · [IMDb খোঁজ](https://movies.sayed.app/imdb)

## ডেটার উৎস

| কী দেখা যায় | উৎস |
| --- | --- |
| বাংলা সিনেমা, টিভি সিরিজ, পর্ব ও পোস্টার | [TMDB](https://www.themoviedb.org/) |
| সাঈদের ব্যক্তিগত দেখার পরিসংখ্যান ও সাম্প্রতিক ইতিহাস | [Trakt ট্র্যাকার API](https://trakt.sayed.app/docs), প্রতি ২৪ ঘণ্টায় হালনাগাদ হয় |

## লোকাল ডেভেলপমেন্ট

```sh
npm ci
npm run dev
```

[localhost:3000](http://localhost:3000)-এ সাইটটি খুলুন। লোকাল ক্রেডেনশিয়াল `.env.local`-এ রাখুন।

| ভেরিয়েবল | কোথায় লাগে |
| --- | --- |
| `TMDB_API_KEY` | লাইভ ক্যাটালগ, সার্চ এবং চলচ্চিত্র ও সিরিজের বিস্তারিত তথ্য |
| `TRAKT_CLIENT_ID`, `TRAKT_ACCESS_TOKEN` | চলচ্চিত্র ও সিরিজের বিস্তারিত পাতায় ব্যক্তিগত দেখার ইতিহাস |

হোমপেজ ও `/trakt`-এর পরিসংখ্যান পাবলিক API থেকে আসে। সেগুলোর জন্য লোকাল Trakt ক্রেডেনশিয়াল লাগে না।

```sh
npm run lint
npm run build
```

## Cloudflare Pages

| সেটিং | মান |
| --- | --- |
| Production branch | `master` |
| Build command | `npx @cloudflare/next-on-pages@1` |
| Build output directory | `.vercel/output/static` |
| Compatibility flag | Production ও Preview উভয় পরিবেশে `nodejs_compat` |

Cloudflare-এ API কী ও টোকেন [encrypted secrets](https://developers.cloudflare.com/pages/functions/bindings/#secrets) হিসেবে রাখুন।

## কৃতজ্ঞতা

এই সাইট TMDB API ব্যবহার করে। TMDB এই সাইটকে অনুমোদন বা প্রত্যয়ন করেনি।
