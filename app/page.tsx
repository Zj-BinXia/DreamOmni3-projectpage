import {
  editingCases,
  generationCases,
  modelOrder,
  type QualitativeCase,
} from "./qualitative-data";
import {
  editingShowcaseCases,
  generationShowcaseCases,
  type ShowcaseCase,
} from "./showcase-data";

function MediaCard({ src, label, eager = false }: { src: string; label: string; eager?: boolean }) {
  return (
    <figure className="media-card">
      <div className="image-stage">
        <img src={src} alt={label} loading={eager ? "eager" : "lazy"} />
      </div>
      <figcaption>{label}</figcaption>
    </figure>
  );
}

function ExampleFlow({ item, eager = false }: { item: QualitativeCase | ShowcaseCase; eager?: boolean }) {
  const result = "result" in item ? item.result : item.models.dreamomni3;

  return (
    <article className="example-card">
      <div className="example-meta">
        <span>Example {item.id}</span>
        <strong>{item.task}</strong>
      </div>
      <div className="example-flow">
        <div className={`condition-grid condition-count-${item.inputs.length}`}>
          {item.inputs.map((src, index) => (
            <figure className="condition-panel" key={src}>
              <div className="image-stage">
                <img src={src} alt={`Condition image ${index + 1}`} loading={eager ? "eager" : "lazy"} />
              </div>
              <figcaption>Image {index + 1}</figcaption>
            </figure>
          ))}
        </div>
        <figure className="target-panel">
          <div className="image-stage">
            <img src={result} alt={`DreamOmni3 result for ${item.instruction}`} loading={eager ? "eager" : "lazy"} />
          </div>
          <figcaption>Result</figcaption>
          <p className="target-instruction">{item.instruction}</p>
        </figure>
      </div>
    </article>
  );
}

function ComparisonCase({ item, prefix }: { item: QualitativeCase; prefix: string }) {
  return (
    <article className="comparison-case">
      <header>
        <span>{prefix} {item.id}</span>
        <p>{item.instruction}</p>
      </header>
      <div className="comparison-inputs">
        {item.inputs.map((src, index) => (
          <MediaCard src={src} label={`Input ${index + 1}`} key={src} />
        ))}
      </div>
      <div className="model-grid">
        {modelOrder.map(([key, label]) => (
          <figure className={key === "dreamomni3" ? "model-result ours" : "model-result"} key={key}>
            <div className="image-stage">
              <img src={item.models[key]} alt={`${label} result for ${item.instruction}`} loading="lazy" />
            </div>
            <figcaption>{label}</figcaption>
          </figure>
        ))}
      </div>
    </article>
  );
}

const editingGroups = [
  {
    id: "edit-instruction",
    navLabel: "Instruction-based Editing",
    title: "Scribble and Instruction-based Editing",
    cases: [...editingShowcaseCases, ...editingCases].filter((item) => item.task === "Scribble and instruction-based editing"),
  },
  {
    id: "edit-multimodal",
    navLabel: "Multimodal Editing",
    title: "Scribble and Multimodal Instruction-based Editing",
    cases: [...editingShowcaseCases, ...editingCases].filter((item) => item.task === "Scribble and multimodal instruction-based editing"),
  },
  {
    id: "edit-doodle",
    navLabel: "Doodle Editing",
    title: "Doodle Editing",
    cases: [...editingShowcaseCases, ...editingCases].filter((item) => item.task === "Doodle editing"),
  },
  {
    id: "edit-fusion",
    navLabel: "Image Fusion",
    title: "Image Fusion",
    cases: [...editingShowcaseCases, ...editingCases].filter((item) => item.task === "Image fusion"),
  },
];

const generationGroups = [
  {
    id: "gen-instruction",
    navLabel: "Instruction-based Generation",
    title: "Scribble and Instruction-based Generation",
    cases: [...generationShowcaseCases, ...generationCases].filter((item) => item.task === "Scribble and instruction-based generation"),
  },
  {
    id: "gen-multimodal",
    navLabel: "Multimodal Generation",
    title: "Scribble and Multimodal Instruction-based Generation",
    cases: [...generationShowcaseCases, ...generationCases].filter((item) => item.task === "Scribble and multimodal instruction-based generation"),
  },
  {
    id: "gen-doodle",
    navLabel: "Doodle Generation",
    title: "Doodle Generation",
    cases: [...generationShowcaseCases, ...generationCases].filter((item) => item.task === "Doodle generation"),
  },
];

function ResultGroup({
  id,
  index,
  title,
  items,
}: {
  id: string;
  index: number;
  title: string;
  items: Array<QualitativeCase | ShowcaseCase>;
}) {
  return (
    <section className="task-group" id={id} aria-labelledby={`${id}-title`}>
      <header className="task-group-title">
        <span>{String(index).padStart(2, "0")}</span>
        <h3 id={`${id}-title`}>{title}</h3>
      </header>
      <div className="example-list">
        {items.map((item) => <ExampleFlow item={item} key={item.id} />)}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main id="top">
      <a className="skip-link" href="#paper-info">Skip to project information</a>

      <aside className="side-nav" aria-label="Project sections">
        <a className="side-brand" href="#top">DreamOmni3</a>
        <nav>
          <a className="nav-paper" href="#paper-info">Paper Info</a>
          <div className="nav-group">
            <a className="nav-main" href="#editing">Editing Results</a>
            <div className="sub-nav" aria-label="Editing task types">
              {editingGroups.map((group) => (
                <a href={`#${group.id}`} key={group.id}>{group.navLabel}</a>
              ))}
            </div>
          </div>
          <div className="nav-group">
            <a className="nav-main" href="#generation">Generation Results</a>
            <div className="sub-nav" aria-label="Generation task types">
              {generationGroups.map((group) => (
                <a href={`#${group.id}`} key={group.id}>{group.navLabel}</a>
              ))}
            </div>
          </div>
          <a className="nav-comparisons" href="#comparisons">Comparisons</a>
          <a className="nav-citation" href="#citation">Citation</a>
        </nav>
        <p>All images are extracted from the original DreamOmni3 presentation.</p>
      </aside>

      <div className="project-page">
        <section className="paper-info" id="paper-info" aria-labelledby="title">
          <p className="project-label">DreamOmni3 Project Page</p>
          <h1 id="title">DreamOmni3: Scribble-based Editing and Generation</h1>
          <p className="authors">
            <a href="mailto:zjbinxia@gmail.com">Bin Xia</a>, Bohao Peng, Jiyang Liu, Sitong Wu, Jingyao Li,
            Junjia Huang, Xu Zhao, Yitong Wang, Ruihang Chu, Bei Yu, Jiaya Jia
          </p>
          <p className="affiliations">
            The Chinese University of Hong Kong · ByteDance · The Hong Kong University of Science and Technology
          </p>
          <div className="resource-links">
            <a href="/DreamOmni3_TPAMI.pdf">Paper</a>
            <a href="https://huggingface.co/datasets/xiabs/DreamOmni3Bench" target="_blank" rel="noreferrer">DreamOmni3Bench</a>
            <a href="#editing">Results</a>
            <a href="#comparisons">Comparisons</a>
          </div>
        </section>

        <section className="overview-section" id="overview" aria-labelledby="abstract-title">
          <article className="abstract-block">
            <p className="overview-label">Abstract</p>
            <h2 id="abstract-title">Precise visual control through text, images, and freehand scribbles</h2>
            <div className="abstract-copy">
              <p>
                Recently, unified generation and editing models have achieved remarkable success, but their reliance on text prompts makes it difficult to specify exact edit locations and fine-grained visual details. We therefore introduce scribble-based editing and generation, enabling flexible creation through a graphical interface that combines text, images, and freehand scribbles.
              </p>
              <p>
                DreamOmni3 addresses both data creation and framework design. Its synthesis pipeline covers four editing tasks—scribble and instruction-based editing, scribble and multimodal instruction-based editing, image fusion, and doodle editing—and three generation tasks—scribble and instruction-based generation, scribble and multimodal instruction-based generation, and doodle generation.
              </p>
              <p>
                Instead of binary masks, DreamOmni3 jointly feeds the original image and its scribble-modified counterpart into the model. Shared index and position encodings precisely align scribbled regions, while joint training with a vision-language model improves the understanding of abstract user marks. Comprehensive benchmarks and extensive experiments demonstrate strong performance across all seven tasks.
              </p>
            </div>
          </article>

          <div className="scheme-comparison" aria-labelledby="scheme-title">
            <div className="scheme-heading">
              <p className="overview-label">Why Scribbles?</p>
              <h2 id="scheme-title">Beyond Traditional Binary-mask Inpainting</h2>
              <p>
                Binary masks only indicate where to edit. Color-coded scribbles can additionally express what each region means and how multiple source and reference regions relate to one another.
              </p>
            </div>

            <figure className="scheme-figure">
              <img
                src="/media/scribble-vs-binary-mask.svg"
                alt="Comparison between the traditional binary-mask input scheme and the DreamOmni3 scribble input scheme"
              />
              <figcaption>Comparison of the binary-mask input scheme and the scribble input scheme.</figcaption>
            </figure>

            <div className="advantage-grid" aria-label="Advantages of scribble input">
              <article>
                <span>01</span>
                <h3>Color-coded relationships</h3>
                <p>
                  Different brush colors create explicit correspondences between source and reference regions, making complex spatial and logical requirements easy to describe in natural language. A binary mask can only separate black from white.
                </p>
              </article>
              <article>
                <span>02</span>
                <h3>Multiple controls in one image</h3>
                <p>
                  Users can draw several regions on a single image and distinguish them by color. Binary-mask workflows require a separate mask layer for every region, increasing both input complexity and computation.
                </p>
              </article>
              <article>
                <span>03</span>
                <h3>Native fit for RGB models</h3>
                <p>
                  Scribbles remain embedded in natural RGB images, allowing unified generation and editing models to reuse their pretrained visual understanding. Black-and-white masks cannot exploit those capabilities as effectively.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="result-section" id="editing" aria-labelledby="editing-title">
          <div className="section-title">
            <p>Scribble-based Editing</p>
            <h2 id="editing-title">Editing Results</h2>
            <span>Four editing tasks · 42 examples · 1–2 images + instruction → result</span>
          </div>
          <div className="task-groups">
            {editingGroups.map((group, index) => (
              <ResultGroup id={group.id} index={index + 1} title={group.title} items={group.cases} key={group.title} />
            ))}
          </div>
        </section>

        <section className="result-section" id="generation" aria-labelledby="generation-title">
          <div className="section-title">
            <p>Scribble-based Generation</p>
            <h2 id="generation-title">Generation Results</h2>
            <span>Three generation tasks · 16 examples · 1–4 images + instruction → result</span>
          </div>
          <div className="task-groups">
            {generationGroups.map((group, index) => (
              <ResultGroup id={group.id} index={index + 1} title={group.title} items={group.cases} key={group.title} />
            ))}
          </div>
        </section>

        <section className="comparison-section" id="comparisons" aria-labelledby="comparison-title">
          <div className="section-title">
            <p>Qualitative Benchmark</p>
            <h2 id="comparison-title">Compare with the Alternatives</h2>
            <span>Every image is shown in full, without cropping.</span>
          </div>

          <h3 className="comparison-group-title">Scribble-based Editing</h3>
          <div className="comparison-list">
            {editingCases.map((item) => <ComparisonCase item={item} prefix="Editing" key={item.id} />)}
          </div>

          <h3 className="comparison-group-title generation-comparison-title">Scribble-based Generation</h3>
          <div className="comparison-list">
            {generationCases.map((item) => <ComparisonCase item={item} prefix="Generation" key={item.id} />)}
          </div>
        </section>

        <section className="citation" id="citation" aria-labelledby="citation-title">
          <h2 id="citation-title">Citation</h2>
          <pre>{`@article{xia2025dreamomni3,
  title   = {DreamOmni3: Scribble-based Editing and Generation},
  author  = {Xia, Bin and Peng, Bohao and Liu, Jiyang and Wu, Sitong
             and Li, Jingyao and Huang, Junjia and Zhao, Xu and Wang,
             Yitong and Chu, Ruihang and Yu, Bei and others},
  journal = {arXiv preprint arXiv:2512.22525},
  year    = {2025}
}`}</pre>
        </section>

        <footer>
          <p>DreamOmni3 · Scribble-based Editing and Generation</p>
          <a href="#top">Back to top ↑</a>
        </footer>
      </div>
    </main>
  );
}
