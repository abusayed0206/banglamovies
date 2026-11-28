# বাংলা চলচ্চিত্র

বাংলা সিনেমা ও টিভি সিরিজ খোঁজার সংগ্রহশালা। চলচ্চিত্র, সিরিজ ও পর্বের তথ্য আসে [TMDB](https://www.themoviedb.org/) থেকে।

হোমপেজ ও `/trakt`-এ সাঈদের ব্যক্তিগত দেখার পরিসংখ্যান এবং সাম্প্রতিক ইতিহাস রয়েছে। [Trakt ট্র্যাকার](https://trakt.sayed.app/docs) প্রতি ২৪ ঘণ্টায় ডেটা হালনাগাদ করে।

## লোকাল ডেভেলপমেন্ট

```sh
npm ci
npm run dev
```

ব্রাউজারে [http://localhost:3000](http://localhost:3000) খুলুন। লাইভ ক্যাটালগের জন্য `.env.local`-এ `TMDB_API_KEY` দিন। চলচ্চিত্র ও সিরিজের ব্যক্তিগত Trakt ইতিহাস দেখাতে `TRAKT_CLIENT_ID` ও `TRAKT_ACCESS_TOKEN` দিন। হোমপেজ ও `/trakt`-এর পরিসংখ্যান পাবলিক ট্র্যাকার API ব্যবহার করে।

```sh
npm run lint
npm run build
```

## Cloudflare Pages

- বিল্ড কমান্ড `npx @cloudflare/next-on-pages@1`
- আউটপুট ডিরেক্টরি `.vercel/output/static`
- Preview ও Production উভয় পরিবেশে `nodejs_compat` সক্রিয় রাখুন।
- API কী ও টোকেন [encrypted secrets](https://developers.cloudflare.com/pages/functions/bindings/#secrets) হিসেবে রাখুন।

## কৃতজ্ঞতা

এই সাইট TMDB API ব্যবহার করে। TMDB এই সাইটকে অনুমোদন বা প্রত্যয়ন করেনি।
