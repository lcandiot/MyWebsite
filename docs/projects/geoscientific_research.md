# Geoscientific research

Welcome to a brief selection of research projects I’ve led in the domain of Geosciences. This list isn’t exhaustive — it includes only articles where I’m the first author. Follow me on <a href="https://www.researchgate.net/profile/Lorenzo-Candioti">ResearchGate</a> for updates on my scientific work!

## Validating thermodynamic models of arc-magma differentiation and training neural networks for rapid thermodynamic property inference (2026)

In this article, I tackle one of the biggest computational hurdles in reactive transport modelling: the sheer slowness of traditional Gibbs Free Energy Minimization (GFEM). Because calculating mineral phases is often orders of magnitude slower than solving for physics like fluid flow, it creates a massive bottleneck for researchers.

To solve this, I developed a Multi-Layer-Perceptron (MLP) surrogate model designed to replace traditional solvers. The real breakthrough wasn’t just the architecture, but how I handled the data. Geochemical data is notoriously sparse due to the limits of lab experiments, so I built an entirely new workflow to bridge the gap. I started by randomly sampling compositions to capture broad trends, then used a traditional GFEM solver to generate a robust synthetic dataset for training.

The result is a neural network capable of lightning-fast thermodynamic property inference. It performs about **3000x faster** than traditional methods while maintaining high precision, delivering liquid compositions with an **error of less than 1 wt.%**. This approach offers a more efficient path for incorporating complex geochemistry into large-scale models without the typical computational overhead.

::: tip **Why it matters**
Accelerating geochemical computations brings us one step closer to more realistic reactive transport models that simulate geological processes like the formation of critical mineral resources.
:::

::: warning Details
**Tech:** Julia language, Lux.jl, MLP surrogate models, GFEM

**Context:** Postdoc at ETH Zürich

**Article:** [Candioti et al., 2026, Geochemistry, Geophysics, Geosystems](https://doi.org/10.1029/2025GC012766 "Candioti et al., 2026, Gcubed")
:::

<figure class="plot">
  <img
    src="/projects/geoscientific_research/Candioti_et_al_2026_surrogateAccuracy.png"
    alt="Surrogate model accuracy"
  />
  <figcaption>
    <strong> Figure </strong> Surrogate model vs. traditional GFEM-solver predictions for thermodynamic quantities (taken from Candioti et al., 2026).
  </figcaption>
</figure>

## Horizontal force required for subduction initiation (2022)

I used 2D petrological–thermomechanical models to investigate how much horizontal force is needed to trigger subduction at passive margins. The simulations show that moderate shear heating (~50 °C) during deformation can significantly lower the strength of the lithosphere — reducing the required force to around 14–15 TN·m⁻¹, less than half of what an earlier model with an idealised margin needed.

The models account for realistic margin architecture and include mineral phase transitions like the olivine–wadsleyite transformation. Results also reveal how lithospheric strength controls the timing and geometry of slab detachment.

::: tip **Why it matters**
Understanding the mechanical thresholds for subduction helps explain how new convergent plate boundaries can form — a key process in Earth’s tectonic evolution.
:::

::: warning Details
**Tech:** C, Finite Difference, MATLAB, OpenMP

**Context:** PhD at Université de Lausanne

**Article:** [Candioti et al., 2022, Frontiers in Earth Science](https://doi.org/10.3389/feart.2022.785418 "Candioti et al., 2022, Frontiers in Earth Science")
:::

<figure class="plot">
  <img
    src="/projects/geoscientific_research/Candioti_et_al_2022_forces.png"
    alt="Horizontal forces"
   />
  <figcaption>
    <strong> Figure </strong> Horizontal driving force (A), slab pull force (B) and depth of the slab tip (C) during convergence, for models with different limits on the stress in the lithosphere. D–F: three of the models at slab detachment (SD) (taken from Candioti et al., 2022).
  </figcaption>
</figure>

## Buoyancy vs shear forces controlling mountain belt formation (2021)

Using 2D numerical models, I analysed the forces that drive mountain building, with a focus on long-term lithosphere–mantle interactions. My simulations quantify the balance between buoyancy forces and plate-induced shear forces, showing that both contribute significantly to orogenic dynamics. The models also explore how oceanic lithosphere strength and the crustal density structure — shaped in part by chemical reactions during metamorphism — affect how deeply buried rocks return to the surface, and how high mountain belts rise.

::: tip **Why it matters**
This work helps clarify how internal buoyancy forces—often underestimated—play a crucial role in orogen dynamics and mountain building, offering insight into the structural evolution of regions like the Alps and Pyrenees.
:::

::: warning Details
**Tech:** C, Finite Difference, MATLAB, OpenMP

**Context:** PhD at Université de Lausanne

**Article:** [Candioti et al., 2021, Solid Earth](https://doi.org/10.5194/se-12-1749-2021 "Candioti et al., 2021, Solid Earth")
:::

<figure class="plot">
  <img
    src="/projects/geoscientific_research/Candioti_et_al_2021_buoyancy.png"
    alt="Buoyancy vs shear"
  />
  <figcaption>
    <strong> Figure </strong> How the balance of buoyancy force (FB) and shear force (FD) affects the geometry of mountain belts (taken from Candioti et al., 2021).
  </figcaption>
</figure>

## Impact of upper mantle convection on long-term cycles of the lithosphere (2020)

I conducted 2D thermo‑mechanical simulations that model a full tectonic cycle — extension, cooling, and convergence — over ~120 Myr. The goal was to explore how upper mantle convection influences lithospheric thinning and the mechanics of forced subduction initiation at passive margins.

The results show that mantle convection influences whether subduction starts below one margin or below both. The simulations also quantify the horizontal force required to trigger subduction, demonstrating that plate convergence must overcome lithosphere strength shaped by prior hyper-extension and thermal evolution.

::: tip **Why it matters**
This work clarifies how tectonic forces together with suction forces in the mantle can lead to or resist subduction initiation—key to understanding continental breakup and mountain-building processes in regions such as the Alpine Tethys.
:::

::: info **Model verification**
Before modelling the full tectonic cycle, we made sure that our code solves mantle convection correctly by performing a community benchmark defined by [Tosi et al., 2015](https://doi.org/10.1002/2015GC005807 "Tosi et al., 2015, Geochemistry, Geophysics, Geosystems").
:::

::: warning Details
**Tech:** C, Finite Difference, MATLAB, OpenMP

**Context:** PhD at Université de Lausanne

**Article:** [Candioti et al., 2020, Solid Earth](https://doi.org/10.5194/se-11-2327-2020 "Candioti et al., 2020, Solid Earth")
:::


<figure class="plot">
  <img
    src="/projects/geoscientific_research/Candioti_et_al_2020_benchmark.png"
    alt="Convection benchmark"
  />
  <figcaption>
    <strong> Figure </strong> Results of a convection benchmark to verify our in-house CFD solver (taken from Candioti et al., 2020).
  </figcaption>
</figure>

## References

<div class="references">

1. Candioti, L. G., Nathwani, C. L., and Chelle-Michou, C.: Validating thermodynamic models of arc-magma differentiation and training neural networks for rapid thermodynamic property inference, Geochemistry, Geophysics, Geosystems, 27, e2025GC012766, https://doi.org/10.1029/2025GC012766, 2026.
2. Candioti, L. G., Duretz, T., and Schmalholz, S. M.: Horizontal force required for subduction initiation at passive margins with constraints from slab detachment, Frontiers in Earth Science, 10, 785418, https://doi.org/10.3389/feart.2022.785418, 2022.
3. Candioti, L. G., Duretz, T., Moulas, E., and Schmalholz, S. M.: Buoyancy versus shear forces in building orogenic wedges, Solid Earth, 12, 1749–1775, https://doi.org/10.5194/se-12-1749-2021, 2021.
4. Candioti, L. G., Schmalholz, S. M., and Duretz, T.: Impact of upper mantle convection on lithosphere hyperextension and subsequent horizontally forced subduction initiation, Solid Earth, 11, 2327–2357, https://doi.org/10.5194/se-11-2327-2020, 2020.
5. Tosi, N., et al.: A community benchmark for viscoplastic thermal convection in a 2-D square box, Geochemistry, Geophysics, Geosystems, 16, 2175–2196, https://doi.org/10.1002/2015GC005807, 2015.

</div>

