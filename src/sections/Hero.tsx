import { PixelHero } from '../components/PixelHero';
import { projects } from '../data/projects';
import { workAnchorId } from '../utils/anchor';

// 見る側は最初の数十秒で判断するため、代表作の上位3本へ直接飛べるようにする
const pickupWorks = projects.filter((p) => p.featured?.tagline).slice(0, 3);

interface HeroProps {
  onStartBoss: () => void;
}

export function Hero({ onStartBoss }: HeroProps) {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center grid-bg overflow-hidden"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16 pt-20 pb-8">
          {/* Left: Text */}
          <div className="flex-1 text-center md:text-left">
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 border-2"
              style={{ borderColor: 'var(--green)', background: 'rgba(0,0,0,0.4)', boxShadow: '2px 2px 0 #000' }}
            >
              <span className="w-2 h-2 bg-[#46E86A] animate-pulse-glow" />
              <span className="font-pixel text-[8px] text-[#46E86A]">PLAYER 1 · 28卒 就活中</span>
            </div>

            <h1 className="font-dot font-bold text-3xl md:text-4xl lg:text-5xl text-[#FFD200] leading-tight mb-2 text-glow-yellow">
              伊藤 俊生
            </h1>
            <div className="font-pixel text-[10px] text-[#6b6a58] mb-5">
              @shunshun0803
            </div>
            <div className="font-dot text-sm text-[#B7B29A] mb-5">
              会津大学大学院 修士1年 / 2028年3月修了予定
            </div>

            <div className="font-dot text-lg md:text-xl mb-5">
              <span className="text-[#FFD200]">ゲームクライアントエンジニア</span>
              <span className="text-[#6b6a58]"> / </span>
              <span className="text-[#FF7A18]">Unity開発者</span>
            </div>

            <p className="font-dot text-[#B7B29A] text-sm md:text-base leading-relaxed max-w-md mx-auto md:mx-0 mb-8">
              Unity・C# で、触って気持ちいいゲームを作っています。
              3Dアクションの操作感づくりを軸に、強化学習によるボスAIや、DI・R3 を使った変更に強い設計にも取り組んでいます。
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start flex-wrap">
              <button
                onClick={onStartBoss}
                className="pixel-btn font-pixel text-[10px] px-6 py-4 text-black animate-pulse-glow"
                style={{ background: 'var(--yellow)' }}
              >
                ▶ PRESS START
              </button>
              <button
                onClick={() => scrollTo('#works')}
                className="pixel-btn font-pixel text-[10px] px-6 py-4 text-[#FFD200]"
                style={{ background: 'var(--panel)', borderColor: 'var(--yellow)' }}
              >
                制作物を見る
              </button>
              <button
                onClick={() => scrollTo('#contact')}
                className="pixel-btn font-pixel text-[10px] px-6 py-4 text-[#FF7A18]"
                style={{ background: 'var(--panel)', borderColor: 'var(--orange)' }}
              >
                お問い合わせ
              </button>
            </div>

            {/* 代表作ショートカット */}
            <div className="mt-8 max-w-md mx-auto md:mx-0">
              <div className="font-pixel text-[8px] text-[#6b6a58] mb-2">PICK UP WORKS</div>
              <div className="grid grid-cols-3 gap-2">
                {pickupWorks.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => scrollTo(`#${workAnchorId(p.id)}`)}
                    className="group text-left min-w-0 transition-transform duration-150 hover:-translate-y-0.5"
                    style={{ background: 'var(--panel)', border: '2px solid var(--line)', boxShadow: '2px 2px 0 #000' }}
                  >
                    <div className="aspect-video overflow-hidden" style={{ background: '#05050c', borderBottom: '2px solid #000' }}>
                      {p.thumbnail ? (
                        <img src={p.thumbnail} alt="" className="w-full h-full object-cover opacity-85 group-hover:opacity-100" />
                      ) : null}
                    </div>
                    <div className="p-1.5">
                      {/* 日本語のタイトルはピクセルフォントだと崩れるので、ドットフォントで出す */}
                      {/^[\x20-\x7E─]+$/.test(p.title) ? (
                        <div className="font-pixel text-[7px] text-[#FFD200] leading-snug truncate uppercase">{p.title.split(' ─')[0]}</div>
                      ) : (
                        <div className="font-dot text-[10px] font-bold text-[#FFD200] leading-snug truncate">{p.title}</div>
                      )}
                      {p.featured?.tagline ? (
                        <div className="font-dot text-[10px] text-[#B7B29A] leading-snug mt-0.5">{p.featured.tagline}</div>
                      ) : null}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Pixel canvas */}
          <div className="flex-1 w-full max-w-sm md:max-w-none h-72 md:h-[480px]">
            <PixelHero />
          </div>
        </div>

        <div className="flex justify-center pb-8">
          <button
            onClick={() => scrollTo('#works')}
            className="flex flex-col items-center gap-2 text-[#6b6a58] hover:text-[#FFD200] transition-colors duration-200"
          >
            <span className="font-pixel text-[8px]">SCROLL</span>
            <span className="animate-float">▼</span>
          </button>
        </div>
      </div>
    </section>
  );
}
