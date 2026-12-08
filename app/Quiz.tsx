"use client";

import { useEffect, useState } from "react";
import "./globals.css";

type Question = {
  id: number;
  word: string;
  choices: string[];
  answer: string;
  meaning: string;
  example: string;
  translation: string;
};

const QUESTIONS: Question[] = [
  {
    id: 1,
    word: "extend",
    choices: ["延長する", "取消する", "到着する", "提出する"],
    answer: "延長する",
    meaning: "長さ・期間・範囲を広げる",
    example: "The deadline was extended by two days.",
    translation: "締め切りは2日間延長された。",
  },
  {
    id: 2,
    word: "purchase",
    choices: ["広告する", "購入する", "予約する", "運営する"],
    answer: "購入する",
    meaning: "お金を払って商品やサービスを得る",
    example: "Customers can purchase tickets online.",
    translation: "顧客はオンラインでチケットを購入できる。",
  },
  {
    id: 3,
    word: "temporary",
    choices: ["恒久的な", "一時的な", "手頃な", "正確な"],
    answer: "一時的な",
    meaning: "短期間だけ続く",
    example: "The office is closed for temporary repairs.",
    translation: "オフィスは一時的な修繕のため閉鎖されている。",
  },
  {
    id: 4,
    word: "increase",
    choices: ["減少する", "維持する", "増加する", "変更する"],
    answer: "増加する",
    meaning: "数量や程度が多くなる",
    example: "Sales increased by 10 percent last month.",
    translation: "先月、売上は10％増加した。",
  },
  {
    id: 5,
    word: "confirm",
    choices: ["確認する", "発送する", "比較する", "説明する"],
    answer: "確認する",
    meaning: "正しいか確かにする",
    example: "Please confirm your reservation by Friday.",
    translation: "金曜日までに予約を確認してください。",
  },
];

export default function Quiz() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("toeicQuizResult");
    if (saved) {
      try {
        const result = JSON.parse(saved) as { correct: number; total: number };
        setCorrectCount(result.correct);
      } catch {}
    }
  }, []);

  const question = QUESTIONS[index];

  function selectChoice(choice: string) {
    if (answered) return;
    setSelected(choice);
    setAnswered(true);
    if (choice === question.answer) {
      setCorrectCount((count) => count + 1);
    }
  }

  function nextQuestion() {
    if (index === QUESTIONS.length - 1) {
      window.localStorage.setItem(
        "toeicQuizResult",
        JSON.stringify({ correct: correctCount, total: QUESTIONS.length }),
      );
      setFinished(true);
      return;
    }
    setIndex((value) => value + 1);
    setSelected(null);
    setAnswered(false);
  }

  function restart() {
    setIndex(0);
    setSelected(null);
    setCorrectCount(0);
    setAnswered(false);
    setFinished(false);
  }

  if (finished) {
    return (
      <section className="card result">
        <p className="eyebrow">RESULT</p>
        <h1>お疲れさまでした！</h1>
        <p className="score">
          {correctCount}<span> / {QUESTIONS.length}</span>
        </p>
        <p className="muted">正解数</p>
        <button className="primary" onClick={restart}>もう一度挑戦</button>
      </section>
    );
  }

  return (
    <section className="card">
      <header className="header">
        <div>
          <p className="eyebrow">TOEIC VOCABULARY</p>
          <h1>単語クイズ</h1>
        </div>
        <p className="progress">{index + 1} / {QUESTIONS.length}</p>
      </header>

      <div className="progressBar" aria-label="進捗">
        <div style={{ width: `${((index + 1) / QUESTIONS.length) * 100}%` }} />
      </div>

      <article>
        <p className="questionLabel">この単語の意味は？</p>
        <h2 className="word">{question.word}</h2>
        <div className="choices">
          {question.choices.map((choice) => {
            const isCorrect = answered && choice === question.answer;
            const isWrong = answered && choice === selected && choice !== question.answer;
            return (
              <button
                key={choice}
                className={`choice ${isCorrect ? "correct" : ""} ${isWrong ? "wrong" : ""}`}
                onClick={() => selectChoice(choice)}
                disabled={answered}
              >
                {choice}
              </button>
            );
          })}
        </div>
      </article>

      {answered && (
        <aside className="answer" aria-live="polite">
          <p className={selected === question.answer ? "answerStatus correctText" : "answerStatus wrongText"}>
            {selected === question.answer ? "正解！" : "不正解"}
          </p>
          <p><strong>意味：</strong>{question.meaning}</p>
          <p><strong>Example：</strong>{question.example}</p>
          <p className="translation">{question.translation}</p>
          <button className="primary" onClick={nextQuestion}>
            {index === QUESTIONS.length - 1 ? "結果を見る" : "次の問題"}
          </button>
        </aside>
      )}
    </section>
  );
}
