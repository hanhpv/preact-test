import { render } from "preact";
import { getAppElement, getPageContext } from "../shared/page-context.js";

function HomePage() {
  const { apiBase } = getPageContext();

  return (
    <section class="panel hero">
      <p class="eyebrow">Proof of concept</p>
      <h1>Multiple HTML templates, page content mounted by Preact.</h1>
      <p class="lede">
        The server owns the document structure, header, footer, and routes.
        Preact only renders the page body inside a mount node.
      </p>

      <div class="card-grid">
        <article class="card">
          <h2>Server template pages</h2>
          <p>
            <code>index.html</code>, <code>users.html</code>, and{" "}
            <code>user_edit.html</code> are plain HTML skeletons.
          </p>
        </article>

        <article class="card">
          <h2>Page-specific mounts</h2>
          <p>Each page loads its own Preact bundle instead of using SPA routing.</p>
        </article>

        <article class="card">
          <h2>Fake API data</h2>
          <p>Client components fetch data from the API base provided by the page shell.</p>
        </article>

        <article class="card">
          <h2>Current API base</h2>
          <p>
            <code>{apiBase}</code>
          </p>
        </article>
      </div>
    </section>
  );
}

const app = getAppElement();

if (app) {
  render(<HomePage />, app);
}
