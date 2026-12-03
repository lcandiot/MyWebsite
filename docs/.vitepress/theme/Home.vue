<script setup lang="ts">
import { useData, withBase } from 'vitepress'

const { frontmatter } = useData()

// Both lists come from index.md front-matter so new items need no Vue edits
type Item = { date: string | number; kind: string; title: string; source?: string; link: string }
const recent = (frontmatter.value.recent ?? []) as Item[]
const publications = (frontmatter.value.publications ?? []) as Item[]

const href = (link: string) => (/^https?:\/\//.test(link) ? link : withBase(link))
</script>

<template>
  <div class="blend">
    <section class="hero">
      <img class="contours" :src="withBase('/home/contours.svg')" alt="" aria-hidden="true" />
      <div class="hero-inner">
        <p class="eyebrow">Computational geoscientist · Université de Lausanne</p>
        <h1>Science, software<br /><em>and stories</em></h1>
        <p class="lede">I simulate how heat, fluids and chemical reactions shape the Earth, from veins in a rock to the mantle beneath us, with high-performance software that runs on CPUs and GPUs.</p>
        <div class="actions">
          <a class="btn btn-solid" href="#work">See my work</a>
          <a class="btn btn-line" :href="withBase('/contact/index')">Get in touch</a>
        </div>
      </div>
    </section>

    <section id="about">
      <div class="wrap about">
        <img class="portrait" :src="withBase('/home/profile_stahlgiesserei.jpg')" alt="Portrait of Lorenzo Candioti" />
        <p class="eyebrow">01 — About</p>
        <h2>From rock physics to <em>running code</em></h2>
        <p>My love for the mountains brought me to the geosciences. There I discovered a passion for coding, and I have been building numerical models to answer pressing questions in the Earth sciences ever since.</p>
        <p>Today I do this as a computational geoscientist at the Université de Lausanne.</p>
      </div>
    </section>

    <section id="work" class="wrap section">
      <p class="eyebrow">02 — Work</p>
      <h2>Software &amp; <em>research</em></h2>
      <div class="cards">
        <div class="card">
          <figure>
            <video :src="withBase('/home/mantle_convection_3d.mp4')" autoplay muted loop playsinline controls aria-label="3D simulation in YmirForge.jl: mantle convection with hot plumes rising from the core-mantle boundary while cold sheets sink from the surface"></video>
            <figcaption><strong>Movie</strong> Mantle convection in YmirForge.jl. Resolution: 288 × 288 × 96 cells. Run time: about 4 hours* (MacBook M1 Pro, 16-core GPU). *Estimate from a single run, not an exact benchmark.</figcaption>
          </figure>
          <h3>Software development</h3>
          <p>YmirForge.jl is my not-yet-published Julia package for dimension- and backend-agnostic HPC simulations: one code runs in 2D and 3D, on CPUs and GPUs. It covers heat diffusion, mantle, hydrothermal and turbulent convection, shear zones and reaction fronts, and every problem is checked against an exact solution or a published benchmark. It is set to become the flagship software behind all my projects.</p>
          <p>I also contribute to MDoodz, a C library for geodynamic modelling that I used during my PhD to simulate the formation of the European Alps.</p>
          <a class="more" :href="withBase('/projects/software_development')">See the software →</a>
        </div>
        <div class="card">
          <img :src="withBase('/projects/software_dev/ymir_steatization_still.png')" alt="3D simulation: talc fingers climbing a network of veins in serpentinite as silica-bearing fluid reacts with the rock" />
          <h3>Geoscientific research</h3>
          <p>I study how the Earth's interior works: how plates begin to sink, how mountain belts like the Alps form, and how fluids react with rock deep below the surface. Today my focus is reactive fluid flow, the way fluids move through rock and transform it as they go.</p>
          <p>During my PhD, 2D thermo-mechanical models showed that buoyancy forces, often underestimated, can shape mountain belts as much as the push of the plates. More recently, I trained neural networks that predict rock and melt properties about 3000 times faster than conventional thermodynamic solvers, with errors below 1 wt.% for melt compositions.</p>
          <a class="more" :href="withBase('/projects/geoscientific_research')">Read the research →</a>
        </div>
      </div>
    </section>

    <section id="recent">
      <div class="wrap section recent">
        <div class="recent-head">
          <p class="eyebrow">03 — Recent</p>
          <h2>Releases <em>&amp; notes</em></h2>
        </div>
        <div class="recent-list">
          <a v-for="(r, i) in recent" :key="i" class="row" :href="href(r.link)">
            <span class="row-meta">{{ r.date }} · {{ r.kind }}</span>
            <span class="row-title">{{ r.title }}</span>
          </a>
          <a class="more all" :href="withBase('/blog/index')">All writing →</a>
        </div>
      </div>
    </section>

    <section id="publications">
      <div class="wrap section recent">
        <div class="recent-head">
          <p class="eyebrow">04 — Publications</p>
          <h2>Articles <em>&amp; tech</em></h2>
        </div>
        <div class="recent-list">
          <a v-for="p in publications" :key="p.link" class="row" :href="p.link">
            <span class="row-meta">{{ p.date }} · {{ p.kind }}</span>
            <span class="row-title">{{ p.title }}<span class="row-source">{{ p.source }}</span></span>
          </a>
        </div>
      </div>
    </section>

    <section id="contact" class="dark">
      <div class="contact">
        <p class="eyebrow">05 — Contact</p>
        <h2>Have an idea worth simulating?<br /><em>Let’s model it</em></h2>
        <p class="lede">Open to collaborations in science, data analysis, machine learning and engineering.</p>
        <div class="actions">
          <a class="btn btn-light" :href="withBase('/contact/index')">Write to me</a>
          <a class="btn btn-line-dark" href="https://www.linkedin.com/in/lorenzocandioti/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.blend {
  --ink: #1f1e1c;
  --muted: #4f4a43;
  --meta: #6b655c;
  --line: #e4ded3;
  --accent: #8a3a1c;
  font-family: Inter, system-ui, sans-serif;
  color: var(--ink);
  background: #faf8f4;
}
.blend a, .blend a:visited { color: var(--ink); text-decoration: none; }
.blend a:hover { color: var(--accent); text-decoration: none; }
.blend img { border-radius: 0; }
.blend em { font-style: normal; font-weight: 200; }
.blend h1, .blend h2, .blend h3, .blend p { margin: 0; }
.blend h2 { font-size: clamp(30px, 3.6vw, 44px); line-height: 1.12; font-weight: 700; letter-spacing: -0.03em; }

.wrap { max-width: 1180px; margin: 0 auto; padding-left: 32px; padding-right: 32px; box-sizing: border-box; }
.section { padding-top: 112px; padding-bottom: 112px; }
.eyebrow { font-size: 13px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: var(--accent); margin-bottom: 14px !important; }
.lede { font-size: clamp(18px, 2vw, 21px); line-height: 1.5; color: var(--muted); max-width: 600px; }

.actions { display: flex; gap: 14px; flex-wrap: wrap; justify-content: center; margin-top: 12px; }
.btn { font-size: 15px; font-weight: 500; padding: 0 24px; min-height: 48px; box-sizing: border-box; display: inline-flex; align-items: center; border-radius: 8px; }
.blend .btn-solid, .blend .btn-solid:visited { background: var(--accent); color: #faf8f4; }
.blend .btn-solid:hover { background: #6e2e16; color: #faf8f4; }
.btn-line { border: 1px solid var(--ink); }

/* Hero */
.hero { position: relative; overflow: hidden; }
.contours { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: 1200px; max-width: none; height: 860px; opacity: 0.16; pointer-events: none; }
.hero-inner { position: relative; max-width: 960px; margin: 0 auto; padding: 128px 32px 112px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 24px; }
.hero-inner .eyebrow { margin-bottom: 0 !important; }
.hero h1 { font-size: clamp(48px, 7.5vw, 88px); line-height: 1.02; font-weight: 700; letter-spacing: -0.04em; }
.hero h1 em { color: var(--accent); }


/* About */
/* Portrait floats so the text can flow around it; stacked on phones */
.about { padding-top: 112px; padding-bottom: 112px; display: flow-root; }
.blend .portrait { float: left; width: 360px; margin: 0 56px 32px 0; aspect-ratio: 4 / 5; object-fit: cover; object-position: center 18%; border-radius: 16px; }
.about h2 { margin-bottom: 24px; }
.about p:not(.eyebrow) { font-size: 18px; line-height: 1.6; color: var(--muted); margin-bottom: 16px; }
@media (max-width: 720px) {
  .blend .portrait { float: none; width: 100%; max-width: 400px; margin: 0 0 32px; display: block; }
}

/* Work */
.cards { display: flex; flex-direction: column; gap: 72px; margin-top: 48px; }
.card { min-width: 0; display: flex; flex-direction: column; gap: 12px; }
.card img { width: 100%; aspect-ratio: 16 / 10; object-fit: contain; display: block; margin-bottom: 12px; mix-blend-mode: multiply; }
.card figure { display: block; margin: 0 0 12px; }
.card video { width: 100%; height: auto; display: block; border-radius: 12px; margin-bottom: 12px; }
.card h3 { font-size: 24px; font-weight: 600; letter-spacing: -0.02em; }
.card p { font-size: 16px; line-height: 1.6; color: var(--muted); }
.blend .more, .blend .more:visited { font-size: 14px; font-weight: 600; color: var(--accent); margin-top: 8px; align-self: flex-start; min-height: 44px; box-sizing: border-box; padding: 0 20px; border: 1px solid var(--accent); border-radius: 8px; display: inline-flex; align-items: center; }
.blend .more:hover { background: var(--accent); color: #faf8f4; }

/* Recent */
.recent { display: flex; flex-wrap: wrap; gap: 48px; }
.recent-head { flex: 1 1 240px; }
.recent-list { flex: 999 1 560px; min-width: 0; display: flex; flex-direction: column; }
.row { display: flex; flex-wrap: wrap; gap: 6px 32px; padding: 24px 0; border-top: 1px solid var(--line); }
.row:first-child { border-top-color: var(--ink); }
.row:last-of-type { border-bottom: 1px solid var(--line); }
.row-meta { flex: 0 0 130px; font-size: 13px; color: var(--meta); padding-top: 5px; }
.row-title { flex: 1 1 340px; min-width: 0; font-size: 19px; font-weight: 500; line-height: 1.4; }
.row-source { display: block; margin-top: 4px; font-size: 14px; font-weight: 400; color: var(--meta); }
.all { margin-top: 16px !important; min-height: 44px; display: inline-flex; align-items: center; }

/* Contact */
.dark { background: var(--ink); color: #faf8f4; }
.contact { max-width: 880px; margin: 0 auto; padding: 128px 32px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 20px; }
.contact .eyebrow { color: #d1ad96; margin-bottom: 0 !important; }
.contact h2 { font-size: clamp(38px, 5vw, 60px); line-height: 1.06; letter-spacing: -0.035em; }
.contact .lede { color: #cfc8bc; max-width: 520px; font-size: 18px; }
.blend .btn-light, .blend .btn-light:visited { background: #faf8f4; color: var(--ink); }
.blend .btn-light:hover { background: #d1ad96; color: var(--ink); }
.blend .btn-line-dark, .blend .btn-line-dark:visited { border: 1px solid #6b655c; color: #faf8f4; }
.blend .btn-line-dark:hover { border-color: #faf8f4; color: #faf8f4; }
</style>
