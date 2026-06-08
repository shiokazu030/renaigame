const CONFIG = {
  lineUrl: "https://lin.ee/9ur9R55",
  noteUrl: "https://note.com/shindan_labo/n/nf2c21a1bf98e",
  shareUrl: location.href,
};

const TYPES = {
  chase: {
    label: "追いLINE暴走型",
    kicker: "返信が来るまで、心だけ玄関前で待機中。",
    copy: "不安になると、確認したい気持ちが一気に走り出すタイプ。愛されたい気持ちが強いぶん、沈黙を拒絶のサインとして受け取りやすいかも。",
    mission: "送る前に10分だけスマホを伏せて、「今ほしいのは返信？安心？」とメモしてみて。追う前に、自分を先に回収するのが脱出の一歩。",
  },
  patience: {
    label: "我慢しすぎ爆発型",
    kicker: "大丈夫の貯金箱が、もうパンパン。",
    copy: "嫌われたくなくて飲み込むけれど、限界を超えると一気に感情があふれるタイプ。優しさで耐えているうちに、自分の本音が迷子になりやすいです。",
    mission: "小さな違和感を24時間以内に一文で出す練習を。爆発する前の「私は少し寂しかった」が、未来の自分を守ります。",
  },
  orbit: {
    label: "彼中心ぐるぐる型",
    kicker: "予定表の主語が、いつの間にか全部彼。",
    copy: "彼の予定、気分、言葉を中心に一日が回りやすいタイプ。恋を大切にできる人だけど、自分の生活の輪郭が薄くなると苦しくなります。",
    mission: "先に自分の予定を1つ入れてから彼に合わせて。恋愛を中心に置くより、自分の生活に恋愛を招く感覚を取り戻していきましょう。",
  },
  blame: {
    label: "自分責め依存型",
    kicker: "悪いのは私、で片付ける癖がついている。",
    copy: "関係が不安定になると、自分のせいにしてつなぎ止めようとするタイプ。反省できる強さがある一方で、相手の未熟さまで背負いやすいです。",
    mission: "問題を「私の課題」「相手の課題」「二人の課題」に分けて書いてみて。全部を背負わないことは、冷たさではなく回復です。",
  },
  almost: {
    label: "都合いい女卒業寸前型",
    kicker: "もう気づいてる。あとは抜けるだけ。",
    copy: "雑に扱われている違和感に、かなり気づけているタイプ。まだ情が残って揺れるけれど、幸せになる方向へ戻る力はもう育っています。",
    mission: "次に同じ扱いをされたら返す言葉を先に決めておいて。境界線を置けた瞬間、卒業はかなり近いです。",
  },
};

const COMPANIONS = {
  luna: {
    name: "ルナ",
    catch: "不安を照らす月あかり",
    start: "ルナがそっと手を引いた。",
    brave: "いい選択。今のあなた、ちゃんと自分側に戻れてる。",
    worried: "苦しい選択だったね。でも、ここで気づけたらまだ戻れる。",
    result: "最後まで一緒に歩けたね。現実の出口も、ひとつずつ開けよう。",
  },
  moco: {
    name: "モコ",
    catch: "境界線を守る小さな番人",
    start: "モコが扉の前でうなずいた。",
    brave: "その境界線、すごく大事。鍵の音がしたよ。",
    worried: "待って、相手の都合だけで進まないで。深呼吸しよ。",
    result: "あなたの味方でいる練習、もう始まってるよ。",
  },
  nina: {
    name: "ニナ",
    catch: "泣き顔でも進める案内人",
    start: "ニナが小さなランプを灯した。",
    brave: "泣きながらでも進めたら、それはもう脱出ルートだよ。",
    worried: "責める前に、あなたの傷を見てあげて。",
    result: "弱さを置いていかなくていいよ。一緒に連れて出よう。",
  },
};

const STAGES = [
  {
    chapter: "深夜 00:17 / 既読の部屋",
    title: "彼から3時間返信がない",
    scene: "画面には既読だけ。SNSはオンラインっぽい。胸の奥がきゅっとして、指がトーク画面を開いてしまう。",
    choices: [
      { command: "送信する", text: "「忙しい？」ともう一回だけ送る", type: "chase", danger: 18, key: 0, log: "通知音の幻が近づいた。依存ゲージ上昇。" },
      { command: "待機する", text: "平気なふりで寝る。でも朝まで何度も見る", type: "patience", danger: 11, key: 0, log: "ベッドの下に不安が残った。鍵はまだ見つからない。" },
      { command: "自分回収", text: "スマホを伏せて10分だけ待つ", type: "almost", danger: -6, key: 1, log: "鍵のかけらを発見。返信より先に自分を回収した。" },
    ],
  },
  {
    chapter: "夕方 18:42 / 約束の駅",
    title: "急にデートをキャンセルされた",
    scene: "理由は「ごめん、今日むり」。説明は短い。あなたは駅前で、かわいい服の袖を握っている。",
    choices: [
      { command: "飲み込む", text: "怒りたいけど「大丈夫」と返す", type: "patience", danger: 12, key: 0, log: "胸の奥に言葉をしまった。後で爆発しそう。" },
      { command: "自責する", text: "私が重かったのかな、と自分を責める", type: "blame", danger: 15, key: 0, log: "自分責めの罠を踏んだ。視界が少し暗くなる。" },
      { command: "境界線", text: "次はちゃんと埋め合わせして、と伝える", type: "almost", danger: -8, key: 1, log: "鍵のかけらを発見。扉の鎖が少しゆるんだ。" },
    ],
  },
  {
    chapter: "休日 10:08 / 予定表の迷路",
    title: "友だちに誘われた日に彼から連絡",
    scene: "前から楽しみにしていた約束。でも彼が「今日会える？」と言ってきた。心が一瞬で彼の方へ傾く。",
    choices: [
      { command: "彼優先", text: "友だちには謝って、彼を優先する", type: "orbit", danger: 16, key: 0, log: "予定表が彼色に塗り替わった。出口が遠のく。" },
      { command: "停止する", text: "迷いすぎて誰にもすぐ返せない", type: "blame", danger: 10, key: 0, log: "迷路の中央で立ち止まった。時間だけが減っていく。" },
      { command: "自分予約", text: "今日は先約、別日なら会えると返す", type: "almost", danger: -10, key: 1, log: "鍵のかけらを発見。自分の予定が地図になった。" },
    ],
  },
  {
    chapter: "夜 22:31 / 小さな違和感",
    title: "彼の言い方に傷ついた",
    scene: "冗談っぽく言われた言葉が刺さっている。でも空気を壊したくなくて、笑った顔のまま固まってしまった。",
    choices: [
      { command: "長文送信", text: "後から長文で気持ちを全部送る", type: "chase", danger: 15, key: 0, log: "言葉が一気にあふれた。扉の警報が鳴る。" },
      { command: "笑って隠す", text: "笑って流す。あとで一人で泣く", type: "patience", danger: 13, key: 0, log: "涙の部屋に閉じ込められた。鍵は沈んで見えない。" },
      { command: "短く伝える", text: "その言い方は悲しい、と短く伝える", type: "almost", danger: -9, key: 1, log: "鍵のかけらを発見。言葉が出口のランプになった。" },
    ],
  },
  {
    chapter: "朝 07:15 / 脱出口の前",
    title: "また同じことで不安になった",
    scene: "何度も同じ場所に戻ってくる恋。けれど今日は、いつもより少しだけ自分の声が聞こえる。",
    choices: [
      { command: "先に謝る", text: "嫌われる前に謝ってつなぎ止める", type: "blame", danger: 17, key: 0, log: "鎖が手首に戻った。自分責めの影が濃くなる。" },
      { command: "反応待ち", text: "彼の反応が出るまで一日中待つ", type: "orbit", danger: 14, key: 0, log: "脱出口の前で待機してしまった。扉はまだ開かない。" },
      { command: "脱出する", text: "自分の予定を入れて、夜に考え直す", type: "almost", danger: -12, key: 1, log: "最後の鍵のかけらを発見。扉に光が差した。" },
    ],
  },
];

const screens = {
  start: document.querySelector("#startScreen"),
  stage: document.querySelector("#stageScreen"),
  result: document.querySelector("#resultScreen"),
};

const state = {
  index: 0,
  danger: 40,
  keys: 0,
  companion: "luna",
  scores: Object.fromEntries(Object.keys(TYPES).map((key) => [key, 0])),
};

const showScreen = (name) => {
  Object.values(screens).forEach((screen) => screen.classList.remove("screen-active"));
  screens[name].classList.add("screen-active");
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const renderStage = () => {
  const stage = STAGES[state.index];
  document.querySelector("#stageLabel").textContent = `Stage ${state.index + 1}`;
  document.querySelector("#progressText").textContent = `${state.index + 1} / ${STAGES.length}`;
  document.querySelector("#progressBar").style.width = `${((state.index + 1) / STAGES.length) * 100}%`;
  document.querySelector("#doorNumber").textContent = String(state.index + 1).padStart(2, "0");
  document.querySelector("#signalText").textContent = state.keys >= state.index ? "UNLOCK HINT" : "LOCKED";
  document.querySelector("#chapterText").textContent = stage.chapter;
  document.querySelector("#stageTitle").textContent = stage.title;
  document.querySelector("#stageScene").textContent = stage.scene;
  document.querySelector("#gameLog").textContent = "コマンドを選択してください。";
  renderCompanion("normal");
  updateHud();

  const choices = document.querySelector("#choices");
  choices.replaceChildren();

  stage.choices.forEach((choice) => {
    const button = document.createElement("button");
    button.className = "choice-button";
    button.type = "button";
    button.innerHTML = `<small>${choice.command}</small>${choice.text}`;
    button.addEventListener("click", () => selectChoice(choice));
    choices.append(button);
  });
};

const characterMarkup = (key) => `
  <span class="hair"></span>
  <span class="face">
    <i class="eye eye-left"></i>
    <i class="eye eye-right"></i>
    <i class="mouth"></i>
  </span>
  <span class="body"></span>
`;

const renderCompanionOptions = () => {
  const options = document.querySelector("#companionOptions");
  options.replaceChildren();

  Object.entries(COMPANIONS).forEach(([key, companion]) => {
    const button = document.createElement("button");
    button.className = `companion-option${key === state.companion ? " is-selected" : ""}`;
    button.type = "button";
    button.innerHTML = `
      <span class="mini-character" data-companion="${key}" data-mood="normal">${characterMarkup(key)}</span>
      <span>${companion.name}</span>
      <small>${companion.catch}</small>
    `;
    button.addEventListener("click", () => {
      state.companion = key;
      renderCompanionOptions();
    });
    options.append(button);
  });
};

const renderCompanion = (mood) => {
  const stageCompanion = document.querySelector("#stageCompanion");
  const resultCompanion = document.querySelector("#resultCompanion");

  [stageCompanion, resultCompanion].forEach((element) => {
    element.dataset.companion = state.companion;
    element.dataset.mood = mood;
  });
};

const updateHud = () => {
  const danger = Math.max(0, Math.min(100, state.danger));
  document.querySelector("#dangerText").textContent = `${danger}%`;
  document.querySelector("#dangerBar").style.width = `${danger}%`;
  document.querySelector("#keyText").textContent = `${state.keys} / 5`;

  const keyRow = document.querySelector("#keyRow");
  keyRow.replaceChildren();
  Array.from({ length: 5 }).forEach((_, index) => {
    const piece = document.createElement("span");
    piece.className = `key-piece${index < state.keys ? " key-piece-found" : ""}`;
    keyRow.append(piece);
  });
};

const selectChoice = (choice) => {
  const companion = COMPANIONS[state.companion];
  const mood = choice.key > 0 || choice.danger < 0 ? "brave" : "worried";
  state.scores[choice.type] += 1;
  state.danger = Math.max(0, Math.min(100, state.danger + choice.danger));
  state.keys = Math.min(5, state.keys + choice.key);
  document.querySelector("#gameLog").textContent = `${choice.log} ${companion[mood]}`;
  renderCompanion(mood);
  document.querySelector("#doorVisual").classList.add("door-open");
  updateHud();
  state.index += 1;

  window.setTimeout(() => {
    document.querySelector("#doorVisual").classList.remove("door-open");

    if (state.index >= STAGES.length) {
      renderResult();
      showScreen("result");
      return;
    }

    renderStage();
  }, 360);
};

const getWinner = () => {
  const priority = ["almost", "chase", "patience", "orbit", "blame"];
  return Object.entries(state.scores).sort((a, b) => {
    if (b[1] !== a[1]) return b[1] - a[1];
    return priority.indexOf(a[0]) - priority.indexOf(b[0]);
  })[0][0];
};

const renderResult = () => {
  const winnerKey = getWinner();
  const result = TYPES[winnerKey];
  const escapeScore = Math.max(0, Math.min(100, 50 + state.keys * 12 - Math.round(state.danger / 3)));
  const rank = escapeScore >= 80 ? "Sランク脱出" : escapeScore >= 62 ? "Aランク脱出" : escapeScore >= 44 ? "Bランク脱出" : "まだ扉の内側";
  const rankCopy = escapeScore >= 62
    ? "自分を取り戻す選択ができています。この勢いで現実の境界線も回収していきましょう。"
    : "出口の場所は見えています。次は一人で耐えるより、抜け方を一緒に組み立てる段階です。";

  document.querySelector("#escapeRank").innerHTML = `<strong>${rank}</strong><span>脱出成功度 ${escapeScore}% / 鍵のかけら ${state.keys}個 / 依存ゲージ ${state.danger}%<br>${rankCopy}</span>`;
  renderCompanion(escapeScore >= 62 ? "brave" : "worried");
  document.querySelector("#companionResultText").textContent = `${COMPANIONS[state.companion].name}「${COMPANIONS[state.companion].result}」`;
  document.querySelector("#resultKicker").textContent = result.kicker;
  document.querySelector("#resultType").textContent = result.label;
  document.querySelector("#resultCopy").textContent = result.copy;
  document.querySelector("#missionText").textContent = result.mission;
  document.querySelector("#lineButton").href = CONFIG.lineUrl;
  document.querySelector("#noteLink").href = CONFIG.noteUrl;

  const maxScore = Math.max(...Object.values(state.scores), 1);
  const scoreList = document.querySelector("#scoreList");
  scoreList.replaceChildren();

  Object.entries(TYPES).forEach(([key, type]) => {
    const item = document.createElement("div");
    item.className = "score-item";
    item.innerHTML = `
      <span>${type.label}</span>
      <strong>${state.scores[key]}</strong>
      <span class="score-meter"><span style="width: ${(state.scores[key] / maxScore) * 100}%"></span></span>
    `;
    scoreList.append(item);
  });
};

const reset = () => {
  state.index = 0;
  state.danger = 40;
  state.keys = 0;
  Object.keys(state.scores).forEach((key) => {
    state.scores[key] = 0;
  });
  renderStage();
  document.querySelector("#gameLog").textContent = `${COMPANIONS[state.companion].start} コマンドを選択してください。`;
  showScreen("stage");
};

const shareResult = async () => {
  const winner = TYPES[getWinner()];
  const text = `私の恋愛依存脱出タイプは「${winner.label}」でした。あなたはどのタイプ？`;
  const shareData = {
    title: "恋愛依存脱出ゲーム診断",
    text,
    url: CONFIG.shareUrl,
  };

  if (navigator.share) {
    await navigator.share(shareData);
    return;
  }

  await navigator.clipboard.writeText(`${text}\n${CONFIG.shareUrl}`);
  const button = document.querySelector("#shareButton");
  button.textContent = "シェア文をコピーしました";
  setTimeout(() => {
    button.textContent = "結果をシェア";
  }, 1800);
};

document.querySelector("#startButton").addEventListener("click", reset);
document.querySelector("#retryButton").addEventListener("click", reset);
document.querySelector("#shareButton").addEventListener("click", () => {
  shareResult().catch(() => {
    document.querySelector("#shareButton").textContent = "コピーできませんでした";
  });
});

renderCompanionOptions();
renderCompanion("normal");
renderStage();
