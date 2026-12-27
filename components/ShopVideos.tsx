"use client";

import { translator, type Locale } from "@/lib/shop-i18n";
import Image from "next/image";
import { ArrowUpRight, Play, X } from "lucide-react";
import { useRef, useState } from "react";
import { youtubeChannel } from "@/lib/store";

type OfficialVideo = { id: string; title: string; duration: string };
type CreatorVideo = { id: string; title: string; productSlug: string; creator: string; start: number };
type Video = OfficialVideo | CreatorVideo;

const officialVideos: OfficialVideo[] = [
  { id: "0mi2ECWVa1c", title: "타프와 보조 에어폴대 한 번에 접고 수납하기", duration: "1:08" },
  { id: "oJhcvZ86QGc", title: "35cm 에어베이스 에어매트 소개", duration: "1:06" },
  { id: "VrHAGvJaPHM", title: "에어텐트 접는 방법", duration: "1:56" },
  { id: "s0t1joT7Np8", title: "보조 에어폴대 접는 방법", duration: "1:38" }
];

const creatorVideos: CreatorVideo[] = [
  { id: "YHOVhB-Ajdc", productSlug: "cave-days-17-2", title: "케이브데이즈 17.2 에어텐트", creator: "최작가TV JaggaTV", start: 128 },
  { id: "d3FMQnoTK0Y", productSlug: "cave-days-17-2", title: "케이브데이즈 17.2 거실과 침실", creator: "경가캠핑", start: 181 },
  { id: "XyUi4PymvXQ", productSlug: "jc-house-8-0", title: "제이씨하우스 8.0 Pro 기본 구성", creator: "최작가TV JaggaTV", start: 544 },
  { id: "kKkTzTeE47g", productSlug: "jc-house-8-0", title: "제이씨하우스 8.0 Pro와 에어타프", creator: "경가캠핑", start: 12 },
  { id: "CzSnpMg5kAs", productSlug: "airbase-mat", title: "에어베이스 35cm 에어매트", creator: "최작가TV JaggaTV", start: 35 }
];

function watchUrl(video: Video) {
  return `https://www.youtube.com/watch?v=${video.id}${"start" in video ? `&t=${video.start}s` : ""}`;
}

function startLabel(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

export function ShopVideos({ productSlug, locale }: { productSlug?: string; locale: Locale }) {
  const t = translator(locale);
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<Video | null>(null);
  const related = productSlug ? creatorVideos.filter((video) => video.productSlug === productSlug) : creatorVideos;
  if (!related.length) return null;

  function videoLink(video: Video, index: number) {
    const large = productSlug || index === 0;
    return (
      <a
        key={video.id}
        className="shop-video"
        href={watchUrl(video)}
        aria-haspopup="dialog"
        onClick={(event) => {
          if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return;
          event.preventDefault();
          setSelected(video);
          dialog.current.showModal();
        }}
      >
        <div className="shop-video-cover">
          {"creator" in video ? (
            <Image
              src={`/ventix/videos/${video.id}.jpg`}
              width={1280}
              height={720}
              alt=""
              sizes={large ? "(max-width: 920px) 100vw, 50vw" : "(max-width: 920px) 50vw, 22vw"}
            />
          ) : (
            <Image src={`/ventix/videos/${video.id}.avif`} width={720} height={404} alt="" unoptimized />
          )}
          {"duration" in video && <span><Play size={12} fill="currentColor" />{video.duration}</span>}
        </div>
        <div className="shop-video-info">
          <h3>{t(video.title)}</h3>
          {"creator" in video && (
            <p>{video.creator}<span><Play size={12} fill="currentColor" />{t("{time}부터").replace("{time}", startLabel(video.start))}</span></p>
          )}
        </div>
      </a>
    );
  }

  return (
    <section
      id={productSlug ? "product-videos" : "videos"}
      className={productSlug ? "shop-detail-section" : "shop-width shop-section shop-second-section"}
      aria-labelledby="videos-title"
    >
      <div className="shop-section-heading">
        <h2 id="videos-title">{productSlug ? t("제품 소개 영상") : "Ventix TV"}</h2>
        {!productSlug && (
          <a className="shop-text-link" href={youtubeChannel} target="_blank" rel="noopener noreferrer">
            {t("YouTube 채널")} <ArrowUpRight size={18} />
          </a>
        )}
      </div>
      {productSlug ? (
        <div className="shop-grid shop-video-grid">{related.map(videoLink)}</div>
      ) : (
        <>
          <div role="group" aria-labelledby="creator-videos">
            <p className="shop-video-heading" id="creator-videos">{t("크리에이터 영상")}</p>
            <div className="shop-grid shop-creator-grid">{related.map(videoLink)}</div>
          </div>
          <div role="group" aria-labelledby="official-videos" className="shop-official-videos">
            <p className="shop-video-heading" id="official-videos">{t("벤틱스 공식 가이드")}</p>
            <div className="shop-grid shop-video-grid">{officialVideos.map(videoLink)}</div>
          </div>
        </>
      )}
      <dialog
        className="shop-player"
        ref={dialog}
        aria-label={selected ? t(selected.title) : "Ventix TV"}
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="shop-player-bar">
          <h3>{selected && t(selected.title)}</h3>
          <button type="button" title={t("닫기")} aria-label={t("영상 닫기")} onClick={() => dialog.current?.close()}>
            <X size={22} />
          </button>
        </div>
        {selected && (
          <>
            <iframe
              title={t(selected.title)}
              src={`https://www.youtube-nocookie.com/embed/${selected.id}?playsinline=1&rel=0${"start" in selected ? `&start=${selected.start}` : ""}`}
              allow="encrypted-media; picture-in-picture; fullscreen"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
            <div className="shop-player-bar">
              <a className="shop-text-link" href={watchUrl(selected)} target="_blank" rel="noopener noreferrer">
                {t("YouTube에서 보기")} <ArrowUpRight size={16} />
              </a>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
