const ROWS = [
  ['Students send files across messages or chats.', 'Students scan the shop QR and upload to a specific shop order.'],
  ['Staff interpret individual messages for pages, colour and paper.', 'Print settings are recorded in structured fields, with an approved quote.'],
  ['Jobs can be buried across conversations and downloads.', 'Pending, approved, printing and ready orders are visible in one shop queue.'],
  ['Files remain scattered after fulfilment.', 'Eligible temporary files are removed according to our retention policy.'],
];

export default function Problem() {
  return (
    <section className="section">
      <div className="wrap">
        <h2 className="problem-title">Printing shouldn’t start with a WhatsApp thread.</h2>
        <table className="compare">
          <thead>
            <tr>
              <th scope="col">Traditional workflow</th>
              <th scope="col">With PrintlyAI</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([before, after]) => (
              <tr key={before}>
                <td>{before}</td>
                <td>{after}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
