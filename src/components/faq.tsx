import { company } from "@/content/company";
import "./faq.css";

const questions = [
  {
    question: "What types of data can Teanbris collect?",
    answer: "We collect speech, images, video and text. We can also combine formats, such as recordings paired with transcripts. Tell us which languages, locations or recording conditions your dataset needs to cover.",
  },
  {
    question: "Can you annotate data we already have?",
    answer: "Yes. We can label your existing images, videos and text using your categories and examples. If the rules are still taking shape, we can help define how reviewers should handle ambiguous cases.",
  },
  {
    question: "Can we start with a small pilot?",
    answer: "Yes. We agree on a sample size and quality criteria, then prepare a small batch for your review. You can use that batch to refine the instructions and confirm the output format before scaling up.",
  },
  {
    question: "How do you check data quality?",
    answer: "Reviewers compare their work on shared examples to align on the labeling rules. We then check each batch for errors, track corrections and verify the results against your acceptance criteria before delivery.",
  },
  {
    question: "What should I include in a project brief?",
    answer: "Share your goal, data type, estimated volume, deadline and preferred file format. Include a sample or labeling guide if you have one. If you need an NDA, let us know before sending confidential examples.",
  },
  {
    question: "How can I join a project as a contributor?",
    answer: <>Check the <a href={company.website + "/projects"}>project listings</a> for open opportunities and their requirements. You can also <a href={company.website + "/auth?mode=register"}>register as a partner</a> if you work independently or manage a team.</>,
  },
];

export function FAQ() {
  return (
    <section className="faq-section" id="faq" aria-labelledby="faq-title">
      <div className="faq-intro">
        <h2 id="faq-title">Frequently<br/>asked questions</h2>
        <a href={company.website + "/contact"}>Ask us a question <span aria-hidden="true">↗</span></a>
      </div>
      <div className="faq-list">
        {questions.map(({ question, answer }) => (
          <details name="teanbris-faq" key={question}>
            <summary>{question}<span aria-hidden="true"/></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
