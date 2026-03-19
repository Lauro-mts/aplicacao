"use client";

import { useState } from "react";

type FieldDef = { id: string; label: string; type: "text" | "email" | "tel" };

type Step =
  | { kind?: "options"; id: string; question: string; options: { value: string; label: string }[] }
  | { kind: "contact"; id: string; question: string; fields: FieldDef[] };

const steps: Step[] = [
  {
    id: "team_size",
    question: "Quantas pessoas você tem no comercial?",
    options: [
      { value: "1", label: "Uma pessoa" },
      { value: "2-5", label: "Entre 2 a 5 pessoas" },
      { value: "6-10", label: "Entre 6 a 10 pessoas" },
      { value: "10+", label: "Mais de 10 pessoas" },
    ],
  },
  {
    id: "leads_per_month",
    question: "Quantos leads você capta por mês?",
    options: [
      { value: "<50", label: "Menos de 50 leads" },
      { value: "51-100", label: "Entre 51 a 100 leads" },
      { value: "101-400", label: "Entre 101 a 400 leads" },
      { value: "400+", label: "Mais de 400 leads" },
    ],
  },
  {
    id: "law_area",
    question: "Qual área do direito você mais atende?",
    options: [
      { value: "previdenciario", label: "Previdenciário" },
      { value: "trabalhista", label: "Trabalhista" },
      { value: "bancario", label: "Bancário" },
      { value: "outros", label: "Outros" },
    ],
  },
  {
    id: "investment",
    question: "Quanto você investe em tráfego ou está disposto a investir por mês?",
    options: [
      { value: "ate-1000", label: "Invisto/pretendo até R$ 1.000/mês" },
      { value: "1001-3000", label: "Invisto/pretendo entre R$ 1.001 a R$ 3.000/mês" },
      { value: "3001-10000", label: "Invisto/pretendo entre R$ 3.001 a R$ 10.000/mês" },
      { value: "10000+", label: "Invisto/pretendo acima de R$ 10.000/mês" },
    ],
  },
  {
    id: "ai_experience",
    question: "Já usou alguma plataforma de IA?",
    options: [
      { value: "sim-sem-resultado", label: "Sim, não tive resultado" },
      { value: "sim-satisfeito", label: "Sim, estou satisfeito" },
      { value: "nao", label: "Não, quero usar a de vocês" },
    ],
  },
  {
    kind: "contact" as const,
    id: "contact",
    question: "Quase lá! Deixe seus dados de contato.",
    fields: [
      { id: "name", label: "Nome completo", type: "text" as const },
      { id: "email", label: "E-mail", type: "email" as const },
      { id: "phone", label: "Telefone / WhatsApp", type: "tel" as const },
    ],
  },
];

export default function ApplicationForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [animating, setAnimating] = useState(false);

  const step = steps[currentStep];
  const progress = ((currentStep) / steps.length) * 100;
  const selectedValue = answers[step?.id];
  const isContact = step?.kind === "contact";
  const contactStep = isContact ? (step as Extract<Step, { kind: "contact" }>) : null;
  const contactValid = contactStep
    ? contactStep.fields.every((f) => answers[f.id]?.trim())
    : false;
  const canProceed = isContact ? contactValid : !!selectedValue;

  function handleSelect(value: string) {
    setAnswers((prev) => ({ ...prev, [step.id]: value }));
  }

  function handleFieldChange(fieldId: string, value: string) {
    setAnswers((prev) => ({ ...prev, [fieldId]: value }));
  }

  async function handleNext() {
    if (!canProceed) return;
    if (currentStep < steps.length - 1) {
      setAnimating(true);
      setTimeout(() => {
        setCurrentStep((s) => s + 1);
        setAnimating(false);
      }, 220);
    } else {
      await fetch("https://script.google.com/macros/s/AKfycbya-PBs21-in7FJ0NqT4nHiUto3DA24wrfSwDhH-2TI1rrDLI15QUzM7cm-Lq5zKxKv/exec", {
        method: "POST",
        body: JSON.stringify(answers),
      }).catch(() => {});
      setSubmitted(true);
    }
  }

  function handleBack() {
    if (currentStep > 0) {
      setAnimating(true);
      setTimeout(() => {
        setCurrentStep((s) => s - 1);
        setAnimating(false);
      }, 220);
    }
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .lx-root {
          min-height: 100vh;
          background: #FAFAFA;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          font-family: 'Outfit', sans-serif;
          padding: 24px 16px;
        }

        .lx-card {
          background: #fff;
          border-radius: 20px;
          box-shadow: 0 4px 40px rgba(44, 42, 110, 0.10);
          width: 100%;
          max-width: 560px;
          padding: 44px 40px 36px;
          position: relative;
          overflow: hidden;
        }

        .lx-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 4px;
          background: linear-gradient(90deg, #2D2A6E, #6C63FF);
          border-radius: 20px 20px 0 0;
        }

        .lx-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 32px;
        }

        .lx-logo-text {
          font-size: 28px;
          font-weight: 700;
          color: #2D2A6E;
          letter-spacing: -0.5px;
        }

        .lx-progress-track {
          height: 5px;
          background: #EDEDF5;
          border-radius: 99px;
          margin-bottom: 32px;
          overflow: hidden;
        }

        .lx-progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #2D2A6E, #6C63FF);
          border-radius: 99px;
          transition: width 0.4s cubic-bezier(.4,0,.2,1);
        }

        .lx-step-label {
          font-size: 12px;
          font-weight: 600;
          color: #6C63FF;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          margin-bottom: 10px;
        }

        .lx-question {
          font-size: 20px;
          font-weight: 600;
          color: #2D2A6E;
          line-height: 1.35;
          margin-bottom: 24px;
          min-height: 54px;
        }

        .lx-options {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 32px;
          opacity: 1;
          transform: translateY(0);
          transition: opacity 0.22s, transform 0.22s;
        }

        .lx-options.animating {
          opacity: 0;
          transform: translateY(12px);
        }

        .lx-option {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 14px 18px;
          border-radius: 12px;
          border: 2px solid #EDEDF5;
          cursor: pointer;
          transition: border-color 0.18s, background 0.18s, box-shadow 0.18s;
          background: #FAFAFA;
          user-select: none;
        }

        .lx-option:hover {
          border-color: #6C63FF;
          background: #F4F3FF;
        }

        .lx-option.selected {
          border-color: #2D2A6E;
          background: #F0EFFE;
          box-shadow: 0 2px 12px rgba(108, 99, 255, 0.12);
        }

        .lx-option-dot {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          border: 2px solid #EDEDF5;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: border-color 0.18s, background 0.18s;
        }

        .lx-option.selected .lx-option-dot {
          border-color: #2D2A6E;
          background: #2D2A6E;
        }

        .lx-option-dot-inner {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #fff;
          opacity: 0;
          transition: opacity 0.15s;
        }

        .lx-option.selected .lx-option-dot-inner {
          opacity: 1;
        }

        .lx-option-label {
          font-size: 15px;
          font-weight: 400;
          color: #111111;
        }

        .lx-option.selected .lx-option-label {
          font-weight: 500;
          color: #2D2A6E;
        }

        .lx-actions {
          display: flex;
          gap: 12px;
          align-items: center;
        }

        .lx-btn-back {
          background: none;
          border: 2px solid #EDEDF5;
          color: #555566;
          font-family: 'Outfit', sans-serif;
          font-size: 15px;
          font-weight: 500;
          padding: 12px 22px;
          border-radius: 10px;
          cursor: pointer;
          transition: border-color 0.15s, color 0.15s;
        }

        .lx-btn-back:hover {
          border-color: #2D2A6E;
          color: #2D2A6E;
        }

        .lx-btn-next {
          flex: 1;
          background: linear-gradient(90deg, #2D2A6E, #6C63FF);
          color: #fff;
          font-family: 'Outfit', sans-serif;
          font-size: 15px;
          font-weight: 600;
          padding: 13px 28px;
          border-radius: 10px;
          border: none;
          cursor: pointer;
          transition: opacity 0.15s, transform 0.15s;
          letter-spacing: 0.2px;
        }

        .lx-btn-next:disabled {
          opacity: 0.38;
          cursor: not-allowed;
          transform: none;
        }

        .lx-btn-next:not(:disabled):hover {
          opacity: 0.9;
          transform: translateY(-1px);
        }

        /* Success */
        .lx-success {
          text-align: center;
          padding: 12px 0 8px;
        }

        .lx-success-icon {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          background: linear-gradient(135deg, #2D2A6E, #6C63FF);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 24px;
        }

        .lx-success-icon svg {
          width: 28px;
          height: 28px;
        }

        .lx-success-title {
          font-size: 22px;
          font-weight: 700;
          color: #2D2A6E;
          margin-bottom: 10px;
        }

        .lx-success-text {
          font-size: 15px;
          color: #555566;
          line-height: 1.6;
        }

        .lx-field-group {
          display: flex;
          flex-direction: column;
          gap: 14px;
          margin-bottom: 32px;
        }

        .lx-field {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .lx-field label {
          font-size: 13px;
          font-weight: 600;
          color: #2D2A6E;
          letter-spacing: 0.3px;
        }

        .lx-field input {
          padding: 13px 16px;
          border-radius: 12px;
          border: 2px solid #EDEDF5;
          font-family: 'Outfit', sans-serif;
          font-size: 15px;
          color: #111111;
          background: #FAFAFA;
          outline: none;
          transition: border-color 0.18s;
        }

        .lx-field input:focus {
          border-color: #6C63FF;
          background: #fff;
        }

        @media (max-width: 520px) {
          .lx-card { padding: 32px 22px 28px; }
          .lx-question { font-size: 17px; }
        }
      `}</style>

      <div className="lx-root">
        <div className="lx-card">
          <div className="lx-logo">
            <span className="lx-logo-text">lexa</span>
          </div>

          {!submitted ? (
            <>
              <div className="lx-progress-track">
                <div
                  className="lx-progress-fill"
                  style={{ width: `${progress + (100 / steps.length) * (selectedValue ? 1 : 0)}%` }}
                />
              </div>

              <div className="lx-step-label">
                Passo {currentStep + 1} de {steps.length}
              </div>

              <div className="lx-question">{step.question}</div>

              {isContact && contactStep ? (
                <div className="lx-field-group">
                  {contactStep.fields.map((f) => (
                    <div key={f.id} className="lx-field">
                      <label htmlFor={f.id}>{f.label}</label>
                      <input
                        id={f.id}
                        type={f.type}
                        value={answers[f.id] ?? ""}
                        onChange={(e) => handleFieldChange(f.id, e.target.value)}
                        placeholder={f.label}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className={`lx-options${animating ? " animating" : ""}`}>
                  {"options" in step && step.options.map((opt) => (
                    <div
                      key={opt.value}
                      className={`lx-option${selectedValue === opt.value ? " selected" : ""}`}
                      onClick={() => handleSelect(opt.value)}
                      role="radio"
                      aria-checked={selectedValue === opt.value}
                      tabIndex={0}
                      onKeyDown={(e) => e.key === "Enter" && handleSelect(opt.value)}
                    >
                      <div className="lx-option-dot">
                        <div className="lx-option-dot-inner" />
                      </div>
                      <span className="lx-option-label">{opt.label}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="lx-actions">
                {currentStep > 0 && (
                  <button className="lx-btn-back" onClick={handleBack}>
                    Voltar
                  </button>
                )}
                <button
                  className="lx-btn-next"
                  onClick={handleNext}
                  disabled={!canProceed}
                >
                  {currentStep < steps.length - 1 ? "Continuar" : "Enviar aplicação"}
                </button>
              </div>
            </>
          ) : (
            <div className="lx-success">
              <div className="lx-success-icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 12L10 17L19 8" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="lx-success-title">Aplicação enviada!</div>
              <p className="lx-success-text">
                Obrigado pelo interesse na Lexa.<br />
                Em breve nossa equipe entrará em contato.
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
