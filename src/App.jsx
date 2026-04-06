import { useEffect, useMemo, useState } from "react";
import "./App.css";

const DISPLAY_NAME = "mai";
const SITE_PASSWORD = "love";
const ACQUAINTANCE_DATE = "2026-03-24T00:00:00";
const ENGAGEMENT_DATE = "2026-03-27T00:00:00";
const BIRTH_DATE = "2002-04-20T00:00:00";

function TypingText({ text, speed = 35, className = "" }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let index = 0;
    setDisplayed("");

    const interval = setInterval(() => {
      index += 1;
      setDisplayed(text.slice(0, index));
      if (index >= text.length) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return <p className={className}>{displayed}</p>;
}

export default function App() {
  const [enteredPassword, setEnteredPassword] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [error, setError] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);
  const [showLoader, setShowLoader] = useState(true);
  const [counter, setCounter] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  const content = useMemo(
    () => ({
      heroName: DISPLAY_NAME,
      heroSub: "يا أجمل نصيب وأحن قلب في الدنيا ♥️",
      heroText:
        "أنا عملت المكان ده كله مخصوص عشانك يا mai، عشان كل كلمة فيه تكون طالعة من قلبي ليكي، وعشان أوصّل لك قد إيه إنتِ غالية، وقد إيه وجودك فرق معايا، وقد إيه أنا شايفك أجمل وأحن وأرق حد دخل حياتي.",
      meetTitle: "أول يوم قابلتك فيه ❤️",
      meetDate: "24 / 3 / 2026",
      timerTitle: "من أول يوم دخلتي حياتي ❤️",
      timerText:
        "العداد ده من أول يوم قابلتك فيه، ومن ساعتها وأنا حاسس إن الدنيا بقى لها لون مختلف، وإن في حاجة حلوة جدًا حصلتلي اسمها mai.",
      longMessage:
        "يا mai… يمكن الكلام العادي ما يقدرش يشرح اللي جوايا كله، لكن الحقيقة الواضحة عندي إنك بقيتي جزء من يومي وتفكيري وقلبي. إنتِ مش مجرد حد بحبه، إنتِ راحتي، وونس أيامي، والاسم اللي أول ما ييجي في بالي بحس إن قلبي بيهدى. أنا كل اللي عايزه توصلك حقيقة بسيطة جدًا: إن مكانك كبير جدًا جوايا، وإن وجودك بالنسبالي نعمة بحمد ربنا عليها.",
      cuteText:
        "المكان ده معمول مخصوص عشان mai وبس… عشان أجمل بنت وأجمل قلب في الدنيا.",
      finalText:
        "وفي الآخر يا mai… لو كل الكلام ده قدر يوصل جزء صغير من اللي جوايا، فأنا كده مبسوط. إنتِ قيمة كبيرة، ومكانك عندي أكبر من أي وصف، ونفسي دايمًا أشوفك مبسوطة ومطمنة وفرحانة، سواء بكلمة، أو حضن، أو عمر كامل سوا ❤️",
      engagementTitle: "يوم خطوبتنا 💍",
      engagementDate: "27 / 3 / 2026",
      engagementText:
        "يوم 27 / 3 / 2026 مش مجرد تاريخ بالنسبالي… ده يوم له مكانة كبيرة جدًا في قلبي، يوم بفتكره وأنا ممتن، وفرحان، وحاسس قد إيه وجودك في حياتي رزق جميل ودعوة حلوة استجابها ربنا.",
    }),
    []
  );

  const memoryCards = useMemo(
    () => [
      {
        id: 1,
        title: "أول مرة",
        image: "/1.jpg",
        date: "بداية الحكاية",
        text: "من أول مرة شوفتك فيها يا mai، حسّيت إن في حاجة مختلفة جدًا… حاجة دخلت قلبي بهدوء لكن فضلت ثابتة فيه.",
      },
      {
        id: 2,
        title: "ضحكة mai",
        image: "/2.jpg",
        date: "أجمل لحظة",
        text: "ضحكتك يا mai من الحاجات اللي لما بفتكرها الدنيا كلها بتهدى، وكأنها كانت معمولة عشان تفرّح قلبي أنا.",
      },
      {
        id: 3,
        title: "يوم الخطوبة",
        image: "/3.jpg",
        date: "27 / 3 / 2026",
        text: "يوم خطوبتنا يا mai من الأيام اللي ليها مكانة خاصة جدًا جوا قلبي، يوم بيخليني أبتسم كل ما أفتكره.",
      },
      {
        id: 4,
        title: "العمر الجاي",
        image: "/4.jpg",
        date: "أمنيتي",
        text: "أمنيتي من قلبي إن كل اللي جاي يكون أجمل، وإن الضحكة تفضل على وشك، وإن ربنا يكتب لنا الخير والراحة والسعادة سوا.",
      },
    ],
    []
  );

  const timelineItems = useMemo(
    () => [
      {
        title: "أول مقابلة",
        date: "24 / 3 / 2026",
        text: "ده اليوم اللي بدأت فيه الحكاية الحلوة، واليوم اللي بقي له قيمة كبيرة جدًا في قلبي عشان بدأ باسم mai.",
      },
      {
        title: "إحساس مختلف",
        date: "بعدها",
        text: "من بعد أول مقابلة، وأنا حاسس إنك شخص مختلف فعلًا، وإن وجودك مش عادي ولا بسيط بالنسبة لي.",
      },
      {
        title: "الخطوبة",
        date: "27 / 3 / 2026",
        text: "يوم خطوبتنا كان من الأيام اللي اتكتبت جوه قلبي قبل ما تتكتب في التاريخ، يوم مليان معنى وفرحة وامتنان.",
      },
      {
        title: "النهارده",
        date: "دلوقتي",
        text: "دلوقتي أنا لسه شايفك أجمل نعمة، ولسه نفسي أشوفك دايمًا مرتاحة، سعيدة، ومطمنة.",
      },
    ],
    []
  );

  const cuteFacts = useMemo(
    () => [
      { title: "اسم اللي في قلبي", value: DISPLAY_NAME },
      { title: "عيد ميلاد mai", value: "20 / 4 / 2002" },
      { title: "أول مقابلة", value: "24 / 3 / 2026" },
      { title: "الخطوبة", value: "27 / 3 / 2026" },
    ],
    []
  );

  const reasons = useMemo(
    () => [
      "ضحكتك يا mai",
      "صوتك",
      "حنانك",
      "طيبتك",
      "طريقة كلامك",
      "عيونك",
      "وجودك",
      "تفاصيلك",
      "هدوءك",
      "قلبك",
    ],
    []
  );

  const loveParagraphs = useMemo(
    () => [
      "يا mai… أنا كل ما أحاول أوصف مكانك جوايا، بحس إن الكلام أقل من اللي جوا القلب بكتير. إنتِ بالنسبالي مش مجرد شخص بحبه، إنتِ إحساس بالأمان، وراحة في وسط زحمة الدنيا، وهدوء بيجي مع مجرد فكرة منك.",
      "أنا بحبك يا mai بطريقة فيها سكينة، بطريقة فيها امتنان، بطريقة تخلي قلبي كل يوم يقول الحمد لله على وجودك. وجودك فرق فيا أنا شخصيًا، وخلى نظرتي لأيام كتير أحسن وأهدى وأجمل.",
      "في حاجات كتير جدًا ممكن تتحكي عنك، لكن أجمل حاجة فيكي إنك قريبة من القلب من غير مجهود. حضورك جميل، وكلامك جميل، وطريقتك فيها حنية نادرة، ودي من الحاجات اللي خلت اسمك يفضل محفور جوايا بالشكل ده.",
      "يا mai، أنا ساعات كتير ببقى عايز أقولك إنك نعمة، بس الكلمة نفسها بحسها قليلة. لأن النعمة دي مش مجرد وجود وخلاص، دي راحة وسند وونس وإحساس إن في حد وجوده لوحده كفاية يهون اليوم كله.",
      "أنا لما بفكر فيكي، ما بفكرش في لحظة واحدة أو موقف واحد… أنا بفكر في إحساس كامل. إحساس فيه فرحة وحنين وراحة وحب كبير. وكل ده مرتبط عندي باسم واحد بس: mai.",
      "إنتِ جميلة في كل تفاصيلك، جميلة في ضحكتك، في نظرتك، في طريقة حكيك، في حضورك، وحتى في الحاجات الصغيرة اللي يمكن غيري ما ياخدش باله منها. أنا باخد بالي من كل ده، وبيفرق معايا جدًا.",
      "لو سألتيني إيه أكتر حاجة بحسها ناحيتك، فهقولك الطمأنينة. لأنك من الناس اللي وجودها بيهدي القلب، ويخلي المشاعر صادقة من غير تصنع، ويخليني حابب دايمًا أبقى أحسن وأصدق وأحن.",
      "يا mai… أنا نفسي أشوفك دايمًا مبسوطة، ونفسي كل حاجة حلوة في الدنيا تبقى من نصيبك، ونفسي أكون سبب في راحتك وضحكتك واطمئنانك. وده مش كلام لحظة، ده شعور حقيقي جوايا بجد.",
    ],
    []
  );

  useEffect(() => {
    const timeout = setTimeout(() => setShowLoader(false), 2200);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const startDate = new Date(ACQUAINTANCE_DATE);

    const updateCounter = () => {
      const now = new Date().getTime();
      const start = startDate.getTime();
      const difference = now - start;

      if (difference <= 0) {
        setCounter({
          days: "00",
          hours: "00",
          minutes: "00",
          seconds: "00",
        });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor(
        (difference % (1000 * 60 * 60)) / (1000 * 60)
      );
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setCounter({
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      });
    };

    updateCounter();
    const interval = setInterval(updateCounter, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!isUnlocked) return;

    const audio = document.getElementById("loveAudio");
    if (!audio) return;

    const playAudio = async () => {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    };

    playAudio();
  }, [isUnlocked]);

  const handleUnlock = async (e) => {
    e.preventDefault();

    if (enteredPassword === SITE_PASSWORD) {
      setIsUnlocked(true);
      setError("");

      setTimeout(async () => {
        const audio = document.getElementById("loveAudio");
        if (!audio) return;
        try {
          await audio.play();
          setIsPlaying(true);
        } catch {
          setIsPlaying(false);
        }
      }, 250);
    } else {
      setError(`الباسورد غلط يا ${DISPLAY_NAME} 🤍`);
    }
  };

  const toggleMusic = async () => {
    const audio = document.getElementById("loveAudio");
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  if (showLoader) {
    return (
      <div className="loader-page" dir="rtl">
        <div className="loader-hearts">
          <span>❤</span>
          <span>❤</span>
          <span>❤</span>
        </div>
        <div className="loader-circle"></div>
        <h1>جارِ تجهيز أجمل رسالة في الدنيا لـ {DISPLAY_NAME} 🤍</h1>
      </div>
    );
  }

  if (!isUnlocked) {
    return (
      <div className="password-page" dir="rtl">
        <audio id="loveAudio" loop preload="auto">
          <source src="/love.mp3" type="audio/mpeg" />
        </audio>

        <div className="bg-orb orb-1"></div>
        <div className="bg-orb orb-2"></div>
        <div className="bg-orb orb-3"></div>

        <div className="floating-hearts" aria-hidden="true">
          <span>❤</span>
          <span>❤</span>
          <span>❤</span>
          <span>❤</span>
          <span>❤</span>
          <span>❤</span>
        </div>

        <div className="password-card glass">
          <div className="password-top-image">
            <img src="/profile.jpg" alt={DISPLAY_NAME} />
            <div className="password-image-overlay"></div>
          </div>

          <div className="lock-icon">🔐</div>
          <div className="cute-badge">🤍 رسالة خاصة جدًا لـ mai</div>

          <h1>اكتبي كلمة السر يا {DISPLAY_NAME}</h1>

          <p className="password-subtext">
            المكان ده معمول عشانك يا mai وبس… كل حاجة فيه معمولـة بحب، وكل كلمة
            فيه ليها معنى، وكل تفصيلة فيه شايلة مشاعر صادقة من قلبي ليكي.
          </p>

          <form onSubmit={handleUnlock} className="password-form">
            <input
              type="password"
              placeholder="اكتبي كلمة السر هنا"
              value={enteredPassword}
              onChange={(e) => setEnteredPassword(e.target.value)}
            />
            <button type="submit">افتحي الرسالة 🤍</button>
          </form>

          {error && <div className="error-text">{error}</div>}
        </div>
      </div>
    );
  }

  return (
    <div className="page" dir="rtl">
      <audio id="loveAudio" loop preload="auto">
        <source src="/love.mp3" type="audio/mpeg" />
      </audio>

      <div className="bg-orb orb-1"></div>
      <div className="bg-orb orb-2"></div>
      <div className="bg-orb orb-3"></div>

      <div className="floating-hearts" aria-hidden="true">
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
      </div>

      <main className="container">
        <section className="hero-banner glass">
          <div className="hero-banner-text">
            <span className="small-badge">🤍 رسالة مخصوص لـ mai</span>
            <h1>
              {content.heroName}
              <span>{content.heroSub}</span>
            </h1>

            <TypingText text={content.cuteText} className="typing-line" />
            <p>{content.heroText}</p>

            <div className="top-actions">
              <button className="btn btn-primary" onClick={toggleMusic}>
                {isPlaying ? "إيقاف الأغنية" : "تشغيل الأغنية"}
              </button>

              <button
                className="btn btn-secondary"
                onClick={() =>
                  document
                    .getElementById("counterSection")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                كمّلي للنهاية
              </button>
            </div>
          </div>

          <div className="hero-banner-image">
            <img src="/profile.jpg" alt={DISPLAY_NAME} />
            <div className="hero-banner-overlay"></div>
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card glass">
            <strong>{counter.days}</strong>
            <span>يوم من أول مقابلة</span>
          </div>
          <div className="stat-card glass cute-counter-card">
            <div className="pulse-ring"></div>
            <strong>{counter.hours}</strong>
            <span>ساعة حب</span>
          </div>
          <div className="stat-card glass">
            <strong>{memoryCards.length}</strong>
            <span>ذكرى</span>
          </div>
          <div className="stat-card glass">
            <strong>∞</strong>
            <span>حب</span>
          </div>
        </section>

        <section className="cute-facts-grid">
          {cuteFacts.map((item, index) => (
            <div className="cute-fact-card glass" key={index}>
              <h4>{item.title}</h4>
              <strong>{item.value}</strong>
            </div>
          ))}
        </section>

        <section className="full-cover-section glass">
          <div className="full-cover-image">
            <img src="/profile.jpg" alt={DISPLAY_NAME} />
            <div className="full-cover-overlay"></div>
          </div>

          <div className="full-cover-content">
            <div className="scene-pill">{content.meetTitle}</div>
            <div className="scene-date">{content.meetDate}</div>
            <h2>{content.heroName}</h2>
            <h3>{content.heroSub}</h3>
            <p>{content.heroText}</p>
          </div>
        </section>

        <section className="wide-message glass">
          <span className="small-badge">💍 يوم مميز جدًا</span>
          <h2>{content.engagementTitle}</h2>
          <p>
            <strong>{content.engagementDate}</strong>
          </p>
          <p>{content.engagementText}</p>
        </section>

        <section className="huge-counter-section glass" id="counterSection">
          <span className="small-badge">⏳ عداد الحب</span>
          <h2>{content.timerTitle}</h2>
          <p>{content.timerText}</p>

          <div className="huge-counter-grid">
            <div className="huge-counter-box animated-counter">
              <strong>{counter.days}</strong>
              <span>يوم</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.hours}</strong>
              <span>ساعة</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.minutes}</strong>
              <span>دقيقة</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.seconds}</strong>
              <span>ثانية</span>
            </div>
          </div>

          <div className="music-mini-bar giant-music-bar">
            <div className="music-mini-left">
              <div className={`disc ${isPlaying ? "spin" : ""}`}>🎵</div>
              <div>
                <strong>أغنيتنا</strong>
                <small>هتشتغل لو المتصفح سمح</small>
              </div>
            </div>

            <button className="mini-play-btn" onClick={toggleMusic}>
              {isPlaying ? "Pause" : "Play"}
            </button>
          </div>
        </section>

        <section className="wide-message glass">
          <span className="small-badge">💌 رسالة من قلبي لـ mai</span>
          <h2>كلام لازم يوصلّك</h2>
          <p>{content.longMessage}</p>
        </section>

        <section className="extra-love-section glass">
          {loveParagraphs.map((paragraph, index) => (
            <div className="extra-love-card glass" key={index}>
              <h3>رسالة {index + 1} لـ mai</h3>
              <p>{paragraph}</p>
            </div>
          ))}
        </section>

        <section className="love-columns">
          <div className="love-column-card glass">
            <h3>حاجات بحبها في mai</h3>
            <ul>
              {reasons.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="love-column-card glass">
            <h3>أنا لما بفتكر mai</h3>
            <ul>
              <li>ببتسم من غير سبب</li>
              <li>بفتكر قد إيه وجودها جميل</li>
              <li>بحس إن قلبي بيهدى</li>
              <li>بفتكر تفاصيلها الحلوة</li>
              <li>بشتاق لها أكتر</li>
              <li>وبتأكد إن مكانها كبير جدًا جوايا</li>
            </ul>
          </div>
        </section>

        <section className="timeline-section glass">
          <div className="section-head">
            <h3>Timeline mai</h3>
            <p>مشوار جميل… وكل محطة فيه ليها مكانة كبيرة في قلبي</p>
          </div>

          <div className="timeline-list">
            {timelineItems.map((item, index) => (
              <div className="timeline-item" key={index}>
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <small>{item.date}</small>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="reels-section glass">
          <div className="section-head slider-head">
            <div>
              <h3>4 صور… وكل صورة فيها حكاية مع mai</h3>
              <p>كل صورة شايلة إحساس، وكل إحساس منها ليه مكان خاص جدًا عندي</p>
            </div>

            <div className="slider-buttons">
              <button
                className="slider-btn"
                onClick={() => {
                  const slider = document.getElementById("cardsSlider");
                  slider?.scrollBy({ left: 360, behavior: "smooth" });
                }}
              >
                ←
              </button>
              <button
                className="slider-btn"
                onClick={() => {
                  const slider = document.getElementById("cardsSlider");
                  slider?.scrollBy({ left: -360, behavior: "smooth" });
                }}
              >
                →
              </button>
            </div>
          </div>

          <div className="cards-slider" id="cardsSlider">
            {memoryCards.map((card, index) => (
              <button
                key={card.id}
                className="animated-text-card slider-card"
                onClick={() => setSelectedCard(card)}
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <div className="animated-card-image">
                  <img src={card.image} alt={card.title} />
                </div>

                <div className="animated-card-body">
                  <small>{card.date}</small>
                  <h4>{card.title}</h4>
                  <p>{card.text}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="big-quotes-section glass">
          <div className="quote-box">
            “وفي القلب اسمٌ واحد… كلما ذُكر، ابتسمت الروحُ، واطمأنّ الفؤادُ ♥️”
          </div>
          <div className="quote-box">
            “يا mai… ما كان حضورك عابرًا، بل كان شيئًا جميلًا يشبه الدعوات المستجابة.”
          </div>
          <div className="quote-box">
            “في عينيكِ يا mai حكايةُ طمأنينةٍ… وفي قربكِ عمرٌ من الونس لا يُنسى ❤️”
          </div>
          <div className="quote-box">
            “بعض الأشخاص لا يُشبهون أحدًا… وأنتِ يا mai واحدة من أولئك النادرين.”
          </div>
        </section>

        <section className="gallery-grid-section glass">
          <div className="section-head">
            <h3>جاليري mai</h3>
            <p>4 صور بشكل أكبر وأوضح</p>
          </div>

          <div className="big-gallery-grid">
            {memoryCards.map((item) => (
              <button
                key={item.id}
                className="big-gallery-card"
                onClick={() => setSelectedCard(item)}
              >
                <img src={item.image} alt={item.title} />
                <div className="big-gallery-overlay">
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="extra-love-section glass">
          <div className="extra-love-card glass">
            <h3>بحبك يا mai</h3>
            <p>
              بحبك بطريقة هادية وصادقة وكبيرة… حب فيه أمان وامتنان وفرحة بكل
              تفصيلة فيكي.
            </p>
          </div>
          <div className="extra-love-card glass">
            <h3>يوم ميلادك</h3>
            <p>
              20 / 4 / 2002 يوم مميز لأنه اليوم اللي اتولدت فيه واحدة من أجمل
              النعم اللي شافها قلبي.
            </p>
          </div>
          <div className="extra-love-card glass">
            <h3>وجودك في حياتي</h3>
            <p>
              وجودك مش حاجة عادية بالنسبة لي… وجودك فرق، وأثر، وخلى مشاعر كتير
              جوايا أجمل وأنضج وأصدق.
            </p>
          </div>
        </section>

        <section className="final-cute-section glass">
          <h2>وفي الآخر يا mai…</h2>
          <p>{content.finalText}</p>
        </section>

        <button
          className="back-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          ↑
        </button>
      </main>

      {selectedCard && (
        <div className="modal" onClick={() => setSelectedCard(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedCard(null)}>
              ×
            </button>

            <div className="modal-image">
              <img src={selectedCard.image} alt={selectedCard.title} />
            </div>

            <div className="modal-content">
              <span className="modal-chip">💌 ذكرى خاصة لـ mai</span>
              <small>{selectedCard.date || "ذكرى جميلة"}</small>
              <h3>{selectedCard.title}</h3>
              <p>{selectedCard.text}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}