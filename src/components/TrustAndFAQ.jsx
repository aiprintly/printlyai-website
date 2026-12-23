const TOPICS = [
  ['Document privacy', 'Files are associated with your shop order and accessible only to authorized parties.'],
  ['File retention', 'Eligible temporary documents are removed according to our retention policy.'],
  ['Payments', 'Pay participating shops directly using available cash or UPI options. The shop verifies receipt before marking your order paid.'],
  ['Shop control', 'Your shop reviews print requests and controls order release.'],
];

const FAQS = [
  ['Do students need an app?', 'No app download is planned at launch. Open a participating shop’s QR link in a supported mobile browser.'],
  ['Can I choose different settings for pages?', 'Yes. Configure supported page ranges, colour or black and white, and the paper options offered by that shop.'],
  ['Who receives my payment?', 'At launch, the shop receives your payment directly and confirms it.'],
  ['Can PrintlyAI format my college report?', 'Smart Edit is a pilot for supported changes. Availability depends on validated templates and file type.'],
  ['What happens to uploaded files?', 'Eligible files are removed under the published retention policy. Read the privacy notice for timing and exceptions.'],
  ['Can any printer work automatically?', 'Shops use browser-assisted printing at first. Supported hardware integrations are future enhancements.'],
  ['How can my shop join?', <>Use <a className="text-link" href="#demo">Book a demo</a> to request onboarding.</>],
];

export default function TrustAndFAQ() {
  return (
    <section className="section section-flush">
      <div className="wrap trust">
        <div id="privacy">
          <h2>How files and payments are handled</h2>
          <dl>
            {TOPICS.map(([title, text]) => (
              <div key={title}><dt>{title}</dt><dd>{text}</dd></div>
            ))}
          </dl>
        </div>
        <div id="faq">
          <h2>Questions people ask</h2>
          <div className="accordion">
            {FAQS.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
