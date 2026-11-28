"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { FiActivity, FiArrowRight, FiClock, FiFilm, FiLayers, FiTv } from "react-icons/fi";
import { createTraktResource, parseHistory, parseStats, TRAKT_TRACKER } from "./trakt-stats-data";

const statsResource = createTraktResource("stats", parseStats);
const historyResource = createTraktResource("history", parseHistory);
const number = new Intl.NumberFormat("bn-BD");
const date = new Intl.DateTimeFormat("bn-BD", { dateStyle: "medium", timeZone: "Asia/Dhaka" });
const linkStyle = "inline-flex min-h-11 w-fit items-center gap-2 rounded-md text-sm font-semibold text-[#77e8b1] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#77e8b1]";

function useTraktResource<T>(resource: { read: () => T | undefined; refresh: () => Promise<T> }, enabled = true) {
  const [data, setData] = useState<T>();
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!enabled) return;
    let active = true;
    setData(resource.read());
    resource.refresh().then(
      (result) => { if (active) setData(result); },
      () => { if (active) setFailed(true); },
    );
    return () => { active = false; };
  }, [resource, enabled, attempt]);

  return {
    data,
    failed,
    retry: () => {
      setFailed(false);
      setAttempt((previous) => previous + 1);
    },
  };
}

function RequestStatus({ resource, subject }: {
  resource: { data: unknown; failed: boolean; retry: () => void };
  subject: string;
}) {
  const hasData = resource.data !== undefined;
  if (hasData && !resource.failed) return null;
  return (
    <div className="flex flex-wrap items-center gap-x-4 text-sm text-slate-300">
      <p role="status">
        {resource.failed
          ? hasData ? "সর্বশেষ সংরক্ষিত তথ্য দেখানো হচ্ছে।" : `${subject} এখন পাওয়া যাচ্ছে না।`
          : `${subject} লোড হচ্ছে…`}
      </p>
      {resource.failed && (
        <button type="button" onClick={resource.retry} className={linkStyle}>
          আবার চেষ্টা করুন
        </button>
      )}
    </div>
  );
}

export default function TraktStats({ detailed = false }: { detailed?: boolean }) {
  const stats = useTraktResource(statsResource);
  const history = useTraktResource(historyResource, detailed);
  const heading = useId();
  const Heading = detailed ? "h1" : "h2";
  const metrics = stats.data && [
    { label: "স্বতন্ত্র সিনেমা", value: stats.data.movies, icon: FiFilm },
    { label: "দেখা হয়েছে এমন সিরিজ", value: stats.data.shows, icon: FiTv },
    { label: "স্বতন্ত্র পর্ব", value: stats.data.episodes, icon: FiLayers },
    { label: "আনুমানিক দেখার সময়", value: stats.data.hours, unit: " ঘণ্টা", icon: FiClock },
  ];

  return (
    <section
      lang="bn"
      aria-labelledby={heading}
      className="isolate rounded-2xl border border-[#77e8b1]/20 bg-[#0b1015] bg-[radial-gradient(ellipse_at_top_left,#14302c_0%,transparent_65%)] p-4 text-slate-100 sm:p-7"
    >
      <header className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div>
          <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#77e8b1]">
            <FiActivity aria-hidden="true" />
            <span lang="en">Trakt</span>
          </p>
          <Heading id={heading} className="text-2xl font-semibold leading-snug sm:text-3xl">
            সাঈদের দেখার পরিসংখ্যান
          </Heading>
          <p className="mt-1 text-sm text-slate-300">সব সময়ের ব্যক্তিগত সিনেমা ও টিভি দেখার হিসাব</p>
        </div>
        {detailed ? (
          <a className={linkStyle} href={TRAKT_TRACKER}>
            ট্র্যাকার খুলুন <FiArrowRight aria-hidden="true" />
          </a>
        ) : (
          <Link className={linkStyle} href="/trakt">
            বিস্তারিত দেখুন <FiArrowRight aria-hidden="true" />
          </Link>
        )}
      </header>

      {metrics && stats.data && (
        <>
          <dl className="grid grid-cols-1 gap-2 min-[360px]:grid-cols-2 lg:grid-cols-4">
            {metrics.map(({ label, value, unit, icon: Icon }) => (
              <div key={label} className="rounded-xl border border-white/10 bg-[#101b23] p-3 sm:p-4">
                <Icon aria-hidden="true" className="mb-3 text-[#77e8b1]" />
                <dt className="text-sm text-slate-300">{label}</dt>
                <dd className="mt-0.5 text-xl font-semibold tabular-nums sm:text-2xl">
                  {number.format(value)}{unit && <span className="text-sm font-normal">{unit}</span>}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mb-1 mt-3 text-xs leading-relaxed text-slate-300">
            পরিসংখ্যান হালনাগাদ <time dateTime={stats.data.fetchedAt}>{date.format(new Date(stats.data.fetchedAt))}</time>।
            টিভির হিসাবে বিশেষ পর্ব বাদ দেওয়া হয়েছে।
          </p>
          {detailed && (
            <p className="mb-2 text-xs leading-relaxed text-slate-300">
              সিনেমার দৈর্ঘ্য ও সিরিজের পর্বের গড় দৈর্ঘ্য দিয়ে দেখার সময় হিসাব করা হয়েছে। পুনরায় দেখার সময়ও এতে ধরা হয়েছে।
            </p>
          )}
        </>
      )}
      <RequestStatus resource={stats} subject="পরিসংখ্যান" />

      {detailed && (
        <section className="mt-8 border-t border-white/10 pt-6" aria-labelledby={`${heading}-recent`}>
          <h2 id={`${heading}-recent`} className="text-xl font-semibold">সম্প্রতি দেখা</h2>
          <p className="mb-4 mt-1 text-sm text-slate-300">
            সিনেমা ও টিভি পর্ব মিলিয়ে সর্বশেষ ১২টি পর্যন্ত এন্ট্রি। একই শিরোনাম একাধিকবার থাকতে পারে।
          </p>
          <RequestStatus resource={history} subject="সাম্প্রতিক ইতিহাস" />
          {history.data?.length === 0 && <p className="text-sm text-slate-300">সাম্প্রতিক ইতিহাস খালি।</p>}
          {!!history.data?.length && (
            <ol className="grid gap-2 md:grid-cols-2">
              {history.data.slice(0, 12).map((play) => {
                const Icon = play.type === "movie" ? FiFilm : FiTv;
                return (
                  <li key={`${play.type}-${play.id}`} className="flex min-w-0 items-start gap-3 rounded-xl border border-white/10 bg-[#101b23] p-3">
                    <Icon aria-hidden="true" className="mt-1 shrink-0 text-[#77e8b1]" />
                    <div className="min-w-0 break-words">
                      <p className="font-semibold" dir="auto">{play.name}</p>
                      {(play.episodeCode || play.episodeTitle) && (
                        <p className="text-sm text-slate-300" dir="auto">
                          {[play.episodeCode, play.episodeTitle].filter(Boolean).join(" · ")}
                        </p>
                      )}
                      <p className="mt-1 text-xs text-slate-300">
                        {play.type === "movie" ? "সিনেমা" : "টিভি পর্ব"}{" · "}
                        <time dateTime={play.watchedAt}>{date.format(new Date(play.watchedAt))}</time>
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          )}
        </section>
      )}
    </section>
  );
}
