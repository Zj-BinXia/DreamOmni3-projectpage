const editingCases = [
  {
    tag: "Doodle editing",
    title: "Turn a rough mark into a precise visual change.",
    prompt: "Give the dog a superhero cape while preserving its identity and the beach scene.",
    input: "/media/dog-input.png",
    result: "/media/dog-result.png",
  },
  {
    tag: "Structure control",
    title: "Translate hand-drawn structure into a finished character.",
    prompt: "Render the sketched figure as an anime boy, keeping the original road and pose.",
    input: "/media/anime-input.png",
    result: "/media/anime-result.png",
  },
  {
    tag: "Text rendering",
    title: "Edit words without losing the scene.",
    prompt: "Render the handwritten message naturally on the plane inside the original photograph.",
    input: "/media/text-input.png",
    result: "/media/text-result.png",
  },
  {
    tag: "Object removal",
    title: "Understand the region, then rebuild what belongs behind it.",
    prompt: "Remove the selected apple and recover the surrounding fruit arrangement.",
    input: "/media/apple-input.png",
    result: "/media/apple-result.png",
  },
  {
    tag: "Reference insertion",
    title: "Move an identity across images and contexts.",
    prompt: "Insert the selected toy into the marked position on the sofa.",
    input: "/media/toy-input.png",
    result: "/media/toy-result.png",
  },
  {
    tag: "Appearance transfer",
    title: "Borrow the right attribute—not the whole image.",
    prompt: "Transfer only the reference hairstyle while preserving the group photo.",
    input: "/media/hair-input.png",
    result: "/media/hair-result.png",
  },
];

const multiReference = [
  {
    src: "/media/hero-scene.png",
    label: "Scene composition",
    copy: "Place two referenced subjects in one coherent living-room scene.",
  },
  {
    src: "/media/hero-volcano.png",
    label: "Relational generation",
    copy: "Preserve two identities, their relation, and the requested environment.",
  },
  {
    src: "/media/hero-doodle.png",
    label: "Doodle generation",
    copy: "Interpret the drawing as spatial intent rather than decoration.",
  },
  {
    src: "/media/multi-car.png",
    label: "Multi-object grounding",
    copy: "Bind several objects to explicit marked locations in one frame.",
  },
  {
    src: "/media/multi-texture.png",
    label: "Texture binding",
    copy: "Apply the supplied visual material to the correct target object.",
  },
  {
    src: "/media/multi-underwater.png",
    label: "Open-world creation",
    copy: "Expand a simple sketch into a plausible, atmospheric world.",
  },
];

const navItems = [
  ["00", "Overview", "#overview"],
  ["01", "Capabilities", "#capabilities"],
  ["02", "Editing", "#editing"],
  ["03", "Generation", "#generation"],
  ["04", "Method", "#method"],
  ["05", "Benchmark", "#benchmark"],
  ["06", "Citation", "#citation"],
];

function ArrowIcon() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  return (
    <main>
      <a className="skip-link" href="#overview">
        Skip to project overview
      </a>

      <aside className="sidebar" aria-label="Project sections">
        <a className="brand" href="#top" aria-label="DreamOmni3 home">
          <span className="brand-mark">D3</span>
          <span>DreamOmni3</span>
        </a>
        <nav>
          {navItems.map(([number, label, href]) => (
            <a key={href} href={href}>
              <span>{number}</span>
              {label}
            </a>
          ))}
        </nav>
        <div className="sidebar-note">
          <span className="pulse-dot" />
          Research preview · 2026
        </div>
      </aside>

      <div className="page-shell" id="top">
        <div className="announcement">
          <span>Unified image intelligence</span>
          <span className="announcement-center">Scribble · Reference · Language</span>
          <span>DreamOmni3 / 2026</span>
        </div>

        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span>Research preview</span> One model. Any visual intent.</p>
            <h1 id="hero-title">
              Dream<span>Omni</span>3
            </h1>
            <p className="hero-deck">
              Unified multimodal image generation and editing through marks,
              references, and natural language.
            </p>
            <div className="hero-meta">
              <p><strong>DreamOmni3 Research Team</strong><br />Project page · 2026</p>
              <div className="resource-links" aria-label="Project resources">
                <a href="#overview">Overview <ArrowIcon /></a>
                <a href="#citation">BibTeX <ArrowIcon /></a>
                <span aria-label="Paper coming soon">Paper · soon</span>
              </div>
            </div>
          </div>

          <div className="hero-visual" aria-label="Selected DreamOmni3 results">
            <div className="hero-grid-label">OUTPUT SPACE / 03</div>
            <figure className="hero-card hero-card-main">
              <img src="/media/hero-scene.png" alt="A generated living room scene with a woman and a cat" />
              <figcaption><span>01</span> Multi-reference scene</figcaption>
            </figure>
            <figure className="hero-card hero-card-top">
              <img src="/media/hero-volcano.png" alt="Two referenced people shaking hands in front of a volcano" />
              <figcaption><span>02</span> Relational composition</figcaption>
            </figure>
            <figure className="hero-card hero-card-bottom">
              <img src="/media/hero-doodle.png" alt="A generated cartoon scene of a person watering a tree" />
              <figcaption><span>03</span> Doodle to world</figcaption>
            </figure>
            <div className="scribble-ring" aria-hidden="true" />
          </div>

          <div className="hero-stats" aria-label="Project highlights">
            <div><strong>8+</strong><span>task families</span></div>
            <div><strong>N</strong><span>reference inputs</span></div>
            <div><strong>1</strong><span>unified model</span></div>
            <p>Draw it. Point to it. Describe it. DreamOmni3 turns mixed visual intent into one coherent result.</p>
          </div>
        </section>

        <section className="overview section-pad" id="overview" aria-labelledby="overview-title">
          <div className="section-kicker"><span>00</span> Overview</div>
          <div className="overview-grid">
            <h2 id="overview-title">A more natural way to ask images to change.</h2>
            <div className="overview-copy">
              <p className="lead">Language is powerful—but not every visual relationship is easy to put into words.</p>
              <p>DreamOmni3 combines free-form instructions with scribbles, masks, and multiple references. The model jointly understands <em>what</em> should change, <em>where</em> it belongs, and <em>which</em> visual attributes should be carried into the result.</p>
              <p>One shared formulation supports precise local edits, reference-driven generation, image fusion, spatial composition, and open-ended doodle generation.</p>
            </div>
          </div>
          <div className="manifesto-row" aria-label="DreamOmni3 interaction modes">
            <span>Say it</span><i>+</i><span>Sketch it</span><i>+</i><span>Show it</span><i>=</i><strong>Make it</strong>
          </div>
        </section>

        <section className="capabilities" id="capabilities" aria-labelledby="capabilities-title">
          <div className="capabilities-heading">
            <div className="section-kicker light"><span>01</span> Capabilities</div>
            <h2 id="capabilities-title">A single visual grammar.</h2>
            <p>Different tasks become different combinations of the same three ingredients.</p>
          </div>
          <div className="capability-list">
            <article><span>01</span><h3>Scribble editing</h3><p>Use marks as direct, editable spatial intent.</p></article>
            <article><span>02</span><h3>Reference binding</h3><p>Transfer identities, materials, styles, or objects selectively.</p></article>
            <article><span>03</span><h3>Image fusion</h3><p>Combine several inputs while keeping the result visually coherent.</p></article>
            <article><span>04</span><h3>Doodle generation</h3><p>Turn rough structure into a complete scene or object.</p></article>
          </div>
        </section>

        <section className="overview-figure section-pad" aria-labelledby="task-map-title">
          <div className="section-heading-row">
            <div>
              <p className="mini-label">Task map · rebuilt from source assets</p>
              <h2 id="task-map-title">Editing and generation,<br />without task-specific walls.</h2>
            </div>
            <p>Each example below has been reconstructed from the individual images embedded in the research deck—no flattened slide screenshot.</p>
          </div>
          <div className="task-board">
            <article className="task-module task-module-wide">
              <header><span>01</span><div><b>Doodle editing</b><p>Semantic transformation</p></div></header>
              <div className="task-pair">
                <figure><div className="image-label">MARKED INPUT</div><img src="/media/dog-input.png" alt="Dog with a rough superhero doodle" loading="lazy" /></figure>
                <span className="task-arrow" aria-hidden="true">→</span>
                <figure><div className="image-label accent">RESULT</div><img src="/media/dog-result.png" alt="Dog transformed into a superhero" loading="lazy" /></figure>
              </div>
              <p className="task-instruction">“Turn the doodled region into a superhero costume while preserving the dog.”</p>
            </article>
            <article className="task-module">
              <header><span>02</span><div><b>Instruction editing</b><p>Local removal</p></div></header>
              <div className="task-pair compact">
                <figure><img src="/media/car-remove-input.png" alt="Toy-car scene with a marked removal region" loading="lazy" /></figure>
                <span className="task-arrow" aria-hidden="true">→</span>
                <figure><img src="/media/car-remove-result.png" alt="Toy-car scene after the marked car is removed" loading="lazy" /></figure>
              </div>
            </article>
            <article className="task-module">
              <header><span>03</span><div><b>Reference editing</b><p>Object replacement</p></div></header>
              <div className="task-pair compact">
                <figure><img src="/media/toy-replace-input.png" alt="Teddy-bear scene with a marked target" loading="lazy" /></figure>
                <span className="task-arrow" aria-hidden="true">→</span>
                <figure><img src="/media/toy-replace-result.png" alt="Teddy-bear scene with a handbag inserted" loading="lazy" /></figure>
              </div>
            </article>
            <article className="task-module task-module-wide task-module-dark">
              <header><span>04</span><div><b>Attribute control</b><p>Material and color binding</p></div></header>
              <div className="task-split-pairs">
                <div className="task-pair compact">
                  <figure><img src="/media/material-input.png" alt="Strawberries with a selected target" loading="lazy" /></figure>
                  <span className="task-arrow" aria-hidden="true">→</span>
                  <figure><img src="/media/material-result.png" alt="Selected strawberry changed to wood" loading="lazy" /></figure>
                </div>
                <div className="task-pair compact">
                  <figure><img src="/media/color-input.png" alt="Handbags with a selected target" loading="lazy" /></figure>
                  <span className="task-arrow" aria-hidden="true">→</span>
                  <figure><img src="/media/color-result.png" alt="Selected handbag with the requested color" loading="lazy" /></figure>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="editing section-pad" id="editing" aria-labelledby="editing-title">
          <div className="section-kicker"><span>02</span> Instruction-based editing</div>
          <div className="editing-intro">
            <h2 id="editing-title">From mark<br />to meaning.</h2>
            <p>A red circle is not just a mask. A doodle is not just a line. DreamOmni3 reads marks together with text and image context, then edits only what the user intended.</p>
          </div>
          <div className="case-list">
            {editingCases.map((item, index) => (
              <article className="case-card" key={item.tag}>
                <div className="case-copy">
                  <span className="case-number">0{index + 1}</span>
                  <p className="case-tag">{item.tag}</p>
                  <h3>{item.title}</h3>
                  <p className="prompt">“{item.prompt}”</p>
                </div>
                <figure>
                  <div className="image-label">INPUT</div>
                  <img src={item.input} alt={`${item.tag} input`} loading="lazy" />
                </figure>
                <div className="case-arrow" aria-hidden="true">→</div>
                <figure>
                  <div className="image-label accent">DREAMOMNI3</div>
                  <img src={item.result} alt={`${item.tag} result`} loading="lazy" />
                </figure>
              </article>
            ))}
          </div>
        </section>

        <section className="generation" id="generation" aria-labelledby="generation-title">
          <div className="generation-header">
            <div className="section-kicker light"><span>03</span> Multi-reference generation</div>
            <h2 id="generation-title">Many inputs.<br /><em>One</em> visual thought.</h2>
            <p>DreamOmni3 can bind people, objects, spatial relationships, textures, and style cues from several inputs—without flattening them into a collage.</p>
          </div>
          <div className="generation-grid">
            {multiReference.map((item, index) => (
              <figure key={item.label} className={`generation-card generation-card-${index + 1}`}>
                <img src={item.src} alt={item.copy} loading="lazy" />
                <figcaption>
                  <span>0{index + 1}</span>
                  <div><strong>{item.label}</strong><p>{item.copy}</p></div>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="method section-pad" id="method" aria-labelledby="method-title">
          <div className="section-kicker"><span>04</span> Method</div>
          <div className="method-intro">
            <h2 id="method-title">One encoding scheme for every kind of visual cue.</h2>
            <p>The core idea is simple: jointly encode images, marks, and language so the model can reason over their relationships before synthesizing the output.</p>
          </div>
          <div className="pipeline" aria-label="DreamOmni3 conceptual pipeline">
            <article>
              <div className="pipeline-top"><span>01</span><b>Perceive</b></div>
              <div className="token-stack"><i>IMG 1</i><i>SCRIBBLE</i><i>IMG N</i></div>
              <p>Images and user marks remain distinct, traceable signals.</p>
            </article>
            <div className="pipeline-arrow" aria-hidden="true">↗</div>
            <article className="pipeline-highlight">
              <div className="pipeline-top"><span>02</span><b>Plan</b></div>
              <div className="relation-map"><i>who</i><i>where</i><i>how</i></div>
              <p>Language resolves the intended relation among every input.</p>
            </article>
            <div className="pipeline-arrow" aria-hidden="true">↗</div>
            <article>
              <div className="pipeline-top"><span>03</span><b>Render</b></div>
              <img className="pipeline-image" src="/media/fusion-result.png" alt="A coherent multi-input generation result" loading="lazy" />
              <p>A diffusion transformer produces one coherent visual answer.</p>
            </article>
          </div>
          <div className="method-note">
            <span>Design principle</span>
            <p><strong>Same model, same interface, variable intent.</strong> No separate tool or pipeline is required for each editing and generation task.</p>
          </div>
        </section>

        <section className="benchmark section-pad" id="benchmark" aria-labelledby="benchmark-title">
          <div className="section-heading-row">
            <div>
              <div className="section-kicker"><span>05</span> Qualitative benchmark</div>
              <h2 id="benchmark-title">Follow the composition,<br />not just the prompt.</h2>
            </div>
            <p>A web-native reconstruction of representative deck examples. Inputs and outputs remain separate assets, so every case stays readable on any screen.</p>
          </div>
          <div className="rebuilt-benchmark" role="table" aria-label="DreamOmni3 qualitative editing examples">
            <div className="benchmark-row benchmark-labels" role="row">
              <span role="columnheader">Intent</span><span role="columnheader">Marked input</span><span role="columnheader">DreamOmni3</span>
            </div>
            <div className="benchmark-row" role="row">
              <div className="benchmark-intent" role="cell"><span>01 / Remove</span><strong>Erase the selected car and restore the parking space.</strong></div>
              <figure role="cell"><img src="/media/car-remove-input.png" alt="Marked car removal input" loading="lazy" /></figure>
              <figure role="cell"><img src="/media/car-remove-result.png" alt="Car removal result" loading="lazy" /></figure>
            </div>
            <div className="benchmark-row" role="row">
              <div className="benchmark-intent" role="cell"><span>02 / Replace</span><strong>Replace the selected toy with a handbag.</strong></div>
              <figure role="cell"><img src="/media/toy-replace-input.png" alt="Marked object replacement input" loading="lazy" /></figure>
              <figure role="cell"><img src="/media/toy-replace-result.png" alt="Object replacement result" loading="lazy" /></figure>
            </div>
            <div className="benchmark-row" role="row">
              <div className="benchmark-intent" role="cell"><span>03 / Material</span><strong>Give only the selected strawberry a wooden material.</strong></div>
              <figure role="cell"><img src="/media/material-input.png" alt="Marked material-editing input" loading="lazy" /></figure>
              <figure role="cell"><img src="/media/material-result.png" alt="Material-editing result" loading="lazy" /></figure>
            </div>
            <div className="benchmark-row" role="row">
              <div className="benchmark-intent" role="cell"><span>04 / Color</span><strong>Change the selected bag while preserving the scene.</strong></div>
              <figure role="cell"><img src="/media/color-input.png" alt="Marked color-editing input" loading="lazy" /></figure>
              <figure role="cell"><img src="/media/color-result.png" alt="Color-editing result" loading="lazy" /></figure>
            </div>
          </div>
          <p className="asset-note">Rebuilt from individual PNG assets embedded in the DreamOmni3 presentation—not from a screenshot of the slide.</p>
        </section>

        <section className="citation" id="citation" aria-labelledby="citation-title">
          <div className="citation-copy">
            <div className="section-kicker light"><span>06</span> Citation</div>
            <h2 id="citation-title">Dream it.<br />Then direct it.</h2>
            <p>Paper, code, and an online demo will be released with the technical report.</p>
          </div>
          <div className="bibtex" aria-label="BibTeX citation preview">
            <div className="bibtex-bar"><span>BIBTEX / PREVIEW</span><span>2026</span></div>
            <pre>{`@article{dreamomni3_2026,
  title   = {DreamOmni3: Unified Multimodal
             Image Generation and Editing},
  author  = {DreamOmni3 Research Team},
  year    = {2026},
  note    = {Technical report forthcoming}
}`}</pre>
          </div>
        </section>

        <footer>
          <a className="brand footer-brand" href="#top"><span className="brand-mark">D3</span><span>DreamOmni3</span></a>
          <p>Unified image intelligence<br />Research preview · 2026</p>
          <a href="#top">Back to top ↑</a>
        </footer>
      </div>
    </main>
  );
}
