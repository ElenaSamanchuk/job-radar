import './ApplicationTips.css';

interface Props {
  learningSkills: Array<{ label: string; hint?: string }>;
}

export function ApplicationTips({ learningSkills }: Props) {
  return (
    <section className="tips">
      <h2>Отклик и материалы</h2>
      <p className="tips__portfolio">
        Сначала заполните опросник навыков — приложение подскажет, какие вакансии вам ближе и
        что подтянуть перед откликом.
      </p>

      <div className="tips__grid">
        <article className="tips__card">
          <h3>Что написать в отклике</h3>
          <ul>
            <li>
              <strong>1–2 релевантных кейса</strong> — не всё портфолио, а то, что бьёт в
              вакансию
            </li>
            <li>
              <strong>Стек из опросника</strong> — только то, что отметили «уверенно» или «с AI»
            </li>
            <li>
              <strong>Формат работы</strong> — удалёнка, часовой пояс, когда можете стартовать
            </li>
            <li>
              <strong>Тестовое</strong> — если готовы, предложите короткий scope (лендинг, квиз,
              блок)
            </li>
          </ul>
        </article>

        <article className="tips__card tips__card--wide">
          <h3>Шаблон отклика (RU)</h3>
          <pre className="tips__template">{`Здравствуйте!

Откликаюсь на вакансию [название]. Делаю [ваш фокус: лендинги / воронки / код / vibe coding] под ключ — от идеи до публикации и проверки перед запуском.

Почему релевантно:
• [кейс 1 — задача и результат]
• [кейс 2 — стек и срок]

Мой стек: [3–5 навыков из опросника, где «уверенно» или «с AI»].
Формат: удалённо · готова(ен) к тестовому.

Ссылка на работы: [ваше портфолио или GitHub]

С уважением,
[Имя]`}</pre>
        </article>

        <article className="tips__card">
          <h3>Шаблон (EN)</h3>
          <pre className="tips__template">{`Hi!

I'm applying for [role]. I build [landing pages / funnels / web apps] end-to-end — design intent in code, integrations, QA before launch.

Relevant work:
• [project 1 — outcome]
• [project 2 — stack]

Stack: [top skills from your survey].
Remote · open to a paid test task.

Portfolio: [URL]

Best,
[Name]`}</pre>
        </article>

        <article className="tips__card">
          <h3>Как читать оценку</h3>
          <ul>
            <li>
              <strong>Точно подходит</strong> — ваши навыки закрывают описание; отклик уместен
            </li>
            <li>
              <strong>Подтянуть</strong> — ядро есть; в письме покажите смежный опыт
            </li>
            <li>
              <strong>Под вопросом</strong> — мало пересечений; имеет смысл только если готовы
              быстро закрыть пробелы
            </li>
          </ul>
        </article>

        {learningSkills.length > 0 && (
          <article className="tips__card">
            <h3>Навыки «Учу» — упомянуть честно</h3>
            <ul>
              {learningSkills.map((skill) => (
                <li key={skill.label}>
                  <strong>{skill.label}</strong>
                  {skill.hint ? ` — ${skill.hint}` : ''}
                </li>
              ))}
            </ul>
            <p className="tips__hint">
              Можно написать: «Учу — уже в процессе, готов(а) показать pet-project».
            </p>
          </article>
        )}
      </div>
    </section>
  );
}
