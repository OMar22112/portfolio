import Image from "next/image";
import type { Agent } from "@/lib/data";

/* Illustrated consoles for each agent chapter. Values are samples; Motion animates them on scroll. */

const SHOT_SIZES = "(min-width: 961px) 55vw, 100vw";

function Shot({ agent }: { agent: Agent }) {
  const { image } = agent;
  return (
    <div className="shot pz">
      <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes={SHOT_SIZES} />
    </div>
  );
}

const runs = [
  { id: "run-1", calls: 148, age: 2 },
  { id: "run-2", calls: 96, age: 4 },
];

function AratorStage({ agent }: { agent: Agent }) {
  return (
    <div className="stage">
      <Shot agent={agent} />
      <div className="panel mon mono">
        <div className="hd">
          <span>Run</span>
          <span>Calls</span>
          <span>Last event</span>
          <span>State</span>
        </div>
        {runs.map((r) => (
          <div className="row" key={r.id}>
            <span>{r.id}</span>
            <span className="num" data-calls={r.calls}>
              {r.calls}
            </span>
            <span className="num">
              <span data-age={r.age}>{r.age}</span>s ago
            </span>
            <span>
              <span className="chip">running</span>
            </span>
          </div>
        ))}
        <div className="row">
          <span>run-3</span>
          <span className="num" data-calls="31">
            31
          </span>
          <span className="num">
            <span id="age3">94</span>s ago
          </span>
          <span>
            <span className="chip hung" id="st3">
              stalled
            </span>
          </span>
        </div>
        <div className="ci">
          <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
            <span className="mute">CI</span>
            <span>
              <span className="ctr num" data-to="760">
                760
              </span>{" "}
              tests passed
            </span>
          </div>
          <div className="bar">
            <i id="cibar" />
          </div>
        </div>
      </div>
      <div className="panel err mono" id="err">
        <span className="mute">Failure message</span>
        <span className="raw">harness exit: tool call timeout</span>
        <span>The run stopped waiting on a tool. Check its connection, then retry.</span>
      </div>
      <span className="ill">{agent.note}</span>
    </div>
  );
}

const pipeline = [
  { mark: "r/", label: "Reddit posts" },
  { mark: "T1", label: "Buying intent" },
  { mark: "T2", label: "Product fit" },
  { mark: "Dr", label: "Draft reply" },
  { mark: "OK", label: "Human approves", human: true },
  { mark: "↑", label: "Posted" },
];
const ladder = [
  { name: "OAuth", state: "blocked", cls: "x" },
  { name: "Public JSON", state: "blocked", cls: "x" },
  { name: "RSS", state: "reading", cls: "ok" },
  { name: "Browser", state: "standby", cls: "" },
];

function OpenerStage({ agent }: { agent: Agent }) {
  return (
    <div className="stage">
      <Shot agent={agent} />
      <div className="panel pipe">
        <div className="mono mute">Pipeline</div>
        <div className="nodes">
          <div className="wire" id="wire" />
          {pipeline.map((n) => (
            <div className={"node on" + (n.human ? " hum" : "")} key={n.mark}>
              <i>{n.mark}</i>
              <small>{n.label}</small>
            </div>
          ))}
          {[0, 1, 2, 3, 4].map((i) => (
            <span className="pkt" key={i} />
          ))}
        </div>
      </div>
      <div className="panel ladder mono">
        <span className="mute">Reading Reddit</span>
        <div className="rungs">
          {ladder.map((r) => (
            <div className={"rung" + (r.cls ? " " + r.cls : "")} key={r.name}>
              <span>{r.name}</span>
              <span>{r.state}</span>
            </div>
          ))}
        </div>
      </div>
      <span className="ill">{agent.note}</span>
    </div>
  );
}

const fields = [
  { label: "会社名", value: "サンプル株式会社" },
  { label: "ご担当者名", value: "山田 太郎" },
  { label: "メールアドレス", value: "taro@example.com" },
  { label: "部署名", value: "営業部", learn: true },
  { label: "お問い合わせ内容", value: "新規のお取引についてご相談させてください。" },
];

function HirakuStage({ agent }: { agent: Agent }) {
  return (
    <div className="stage">
      <Shot agent={agent} />
      <div className="panel form">
        <div className="fh">
          <span className="mono mute">お問い合わせフォーム</span>
          <div className="langs mono" id="langs">
            <span className="on">ja</span>
            <span>en</span>
            <span>ko</span>
          </div>
        </div>
        {fields.map((f) => (
          <div className={"fld" + (f.learn ? " learn" : "")} key={f.label} lang="ja">
            <label>{f.label}</label>
            <div className="ty" data-t={f.value}>
              {f.value}
            </div>
          </div>
        ))}
        <div className="send">
          <span className="mono mute">CAPTCHA: handed to a person</span>
          <span>
            <button className="btn" type="button" tabIndex={-1}>
              送信
            </button>{" "}
            <span className="sent mono" id="sent">
              sent
            </span>
          </span>
        </div>
      </div>
      <div className="panel safe mono">
        <div>
          <span>SSRF guard</span>
          <span className="red">on</span>
        </div>
        <div>
          <span>No-solicitation check</span>
          <span className="red">on</span>
        </div>
        <div>
          <span>Unit tests</span>
          <span className="ctr num" data-to="340">
            340
          </span>
        </div>
      </div>
      <span className="ill">{agent.note}</span>
    </div>
  );
}

export function Stage({ agent }: { agent: Agent }) {
  if (agent.id === "arator") return <AratorStage agent={agent} />;
  if (agent.id === "opener") return <OpenerStage agent={agent} />;
  return <HirakuStage agent={agent} />;
}
