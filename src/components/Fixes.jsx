import { fixes } from "../data/fixes";

function Fixes() {
  return (
    <section id="fixes" className="fixes">
      <div className="container">
        <h2>Problems I&apos;ve tracked down</h2>
        <p className="lede">Real bugs from these projects: what people saw, what caused it and what fixed it.</p>
        <div className="fixes-grid">
          {fixes.map((f) => (
            <article key={f.title}>
              <p className="app">{f.app}</p>
              <h3>{f.title}</h3>
              <dl>
                <div>
                  <dt>Problem</dt>
                  <dd>{f.problem}</dd>
                </div>
                <div>
                  <dt>Cause</dt>
                  <dd>{f.cause}</dd>
                </div>
                <div>
                  <dt>Fix</dt>
                  <dd>{f.fix}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Fixes;
