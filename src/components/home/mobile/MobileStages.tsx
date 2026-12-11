import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import { lifecycle } from "@/data/home";

/** "Da compra ao reparo": as etapas em abas (padrão WAI: setas movem a aba e o foco). */
const MobileStages = () => {
  const uid = useId();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const stage = lifecycle[active];

  const go = (index: number) => {
    const next = (index + lifecycle.length) % lifecycle.length;
    setActive(next);
    tabs.current[next]?.focus();
  };
  const onKeyDown = (event: KeyboardEvent, index: number) => {
    if (event.key === "ArrowRight") go(index + 1);
    else if (event.key === "ArrowLeft") go(index - 1);
    else if (event.key === "Home") go(0);
    else if (event.key === "End") go(lifecycle.length - 1);
    else return;
    event.preventDefault();
  };

  return (
    <section className="home-m__sec" aria-labelledby="home-m-stages">
      <h2 id="home-m-stages">Da compra ao reparo</h2>
      <div className="home-m__steps" role="tablist" aria-label="Etapas">
        {lifecycle.map((item, index) => (
          <button
            key={item.id}
            ref={(element) => {
              tabs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`${uid}-tab-${item.id}`}
            aria-selected={index === active}
            aria-controls={`${uid}-panel`}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => onKeyDown(event, index)}
          >
            {item.title}
          </button>
        ))}
      </div>
      <div className="home-m__card" role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-tab-${stage.id}`}>
        <img src={stage.image.src} width={stage.image.width} height={stage.image.height} alt={stage.image.alt} loading="lazy" />
        <div>
          <h3>{stage.title}</h3>
          <p>{stage.body}</p>
          <Link to={stage.href}>{stage.linkLabel}</Link>
        </div>
      </div>
    </section>
  );
};

export default MobileStages;
